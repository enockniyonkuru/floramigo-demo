import { useState, useRef, useEffect, useCallback } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { PaperPlaneRight, Plant, SpinnerGap, Microphone, MicrophoneSlash, SpeakerHigh, Stop, Headset, Info, WaveformSlash } from "@phosphor-icons/react"
import { Plant as PlantType, plants } from "@/lib/plants"
import { motion, AnimatePresence } from "framer-motion"
import { useVoiceCommands, VOICE_COMMANDS } from "@/hooks/useVoiceCommands"
import { toast } from "sonner"

type SpeechRecognitionType = InstanceType<NonNullable<typeof window.SpeechRecognition | typeof window.webkitSpeechRecognition>>

interface Message {
  role: "user" | "assistant"
  content: string
  isVoice?: boolean
}

interface ChatModuleProps {
  myPlants: PlantType[]
  selectedPlant: PlantType | null
  onNavigate?: (tab: string) => void
}

export default function ChatModule({ myPlants, selectedPlant, onNavigate }: ChatModuleProps) {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hi! I'm Floramigo, your plant care companion. 🌱 Ask me anything about caring for your plants, or tell me how you're feeling today. You can type, tap the mic, or enable hands-free mode!" }
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [voiceEnabled, setVoiceEnabled] = useState(true)
  const [showHelp, setShowHelp] = useState(false)
  const recognitionRef = useRef<SpeechRecognitionType | null>(null)
  const synthesisRef = useRef<SpeechSynthesisUtterance | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  const speakResponse = useCallback((text: string) => {
    if (!voiceEnabled || !("speechSynthesis" in window)) return

    window.speechSynthesis.cancel()
    
    const cleanText = text.replace(/[🌱🌿💧🪴🌵🌳🎋💚🩷]/g, "")
    synthesisRef.current = new SpeechSynthesisUtterance(cleanText)
    synthesisRef.current.rate = 1.0
    synthesisRef.current.pitch = 1.1
    synthesisRef.current.volume = 1.0

    const voices = window.speechSynthesis.getVoices()
    const preferredVoice = voices.find(v => v.name.includes("Samantha") || v.name.includes("Google US English Female") || v.name.includes("Microsoft Zira"))
    if (preferredVoice) {
      synthesisRef.current.voice = preferredVoice
    }

    synthesisRef.current.onstart = () => setIsSpeaking(true)
    synthesisRef.current.onend = () => setIsSpeaking(false)
    synthesisRef.current.onerror = () => setIsSpeaking(false)

    window.speechSynthesis.speak(synthesisRef.current)
  }, [voiceEnabled])

  const handleSend = useCallback(async (messageText?: string, fromVoice = false) => {
    const userMessage = (messageText || input).trim()
    if (!userMessage || isLoading) return
    
    setInput("")
    setMessages(prev => [...prev, { role: "user", content: userMessage, isVoice: fromVoice }])
    setIsLoading(true)

    try {
      const plantContext = selectedPlant 
        ? `The user's selected plant is: ${selectedPlant.name} (${selectedPlant.type}). Care needs: moisture ${selectedPlant.moisture?.min || 30}-${selectedPlant.moisture?.max || 60}%, light: ${selectedPlant.light || "Medium"}, temp: ${selectedPlant.temperature?.min || 60}-${selectedPlant.temperature?.max || 80}°F. Common issues: ${selectedPlant.issues?.join(", ") || "None specified"}. Difficulty: ${selectedPlant.difficulty || "Moderate"}. Watering: ${selectedPlant.watering?.frequency || "Weekly"}.`
        : myPlants.length > 0
        ? `User's plants: ${myPlants.map(p => `${p.name} (difficulty: ${p.difficulty || "Unknown"})`).join(", ")}.`
        : "User hasn't added any plants yet."

      const allPlantsInfo = plants.slice(0, 10).map(p => `${p.name}: ${p.type}, moisture ${p.moisture.min}-${p.moisture.max}%, difficulty ${p.difficulty}`).join("; ")

      const prompt = window.spark.llmPrompt`You are Floramigo, a friendly and knowledgeable plant care assistant similar to Alexa but specialized in plants. You combine plant expertise with emotional support.

Context: ${plantContext}
Plant database sample: ${allPlantsInfo}

Guidelines:
- Be warm, encouraging, and conversational like talking to a friend
- Give specific, actionable plant care advice
- If user asks "how is my [plant name] doing", check if it's in their plants and provide status
- If user seems stressed, offer gentle support
- Keep responses concise for voice (2-3 sentences max)
- Use plant metaphors when offering emotional support
- Be natural and conversational, suitable for voice interaction

User message: ${userMessage}`

      const response = await window.spark.llm(prompt, "gpt-4o")
      setMessages(prev => [...prev, { role: "assistant", content: response }])
      
      if (fromVoice || voiceEnabled) {
        speakResponse(response)
      }
    } catch {
      const errorMsg = "I'm having trouble connecting right now. Let me know what plant questions you have and I'll do my best to help! 🌿"
      setMessages(prev => [...prev, { role: "assistant", content: errorMsg }])
    } finally {
      setIsLoading(false)
    }
  }, [input, isLoading, selectedPlant, myPlants, voiceEnabled, speakResponse])

  const handleVoiceCommand = useCallback((action: string, transcript: string) => {
    if (action.startsWith("nav:")) {
      const tab = action.replace("nav:", "")
      if (onNavigate) {
        onNavigate(tab)
        toast.success(`Navigating to ${tab}`)
        speakResponse(`Opening ${tab}`)
      }
    } else if (action === "help") {
      setShowHelp(true)
      const helpText = "You can say commands like: go to plants, show sensors, wellness mode, or take photo. You can also ask me any plant care questions!"
      speakResponse(helpText)
    } else if (action === "mute") {
      setVoiceEnabled(false)
      toast.info("Voice responses muted")
    } else if (action === "unmute") {
      setVoiceEnabled(true)
      toast.success("Voice responses enabled")
      speakResponse("I can speak again!")
    } else if (action === "stop") {
      window.speechSynthesis.cancel()
      setIsSpeaking(false)
      toast.info("Stopped listening")
    } else {
      handleSend(transcript, true)
    }
  }, [onNavigate, speakResponse, handleSend])

  const handleTranscript = useCallback((transcript: string) => {
    handleSend(transcript, true)
  }, [handleSend])

  const handleListeningChange = useCallback((listening: boolean) => {
    setIsListening(listening)
  }, [])

  const handleWakeWordDetected = useCallback(() => {
    toast.success("I'm listening!", { icon: "🌱" })
    speakResponse("Yes?")
  }, [speakResponse])

  const { isHandsFreeMode, isAwake, toggleHandsFreeMode, commands } = useVoiceCommands({
    onCommand: handleVoiceCommand,
    onTranscript: handleTranscript,
    onListeningChange: handleListeningChange,
    onWakeWordDetected: handleWakeWordDetected,
    enabled: true
  })

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const startListening = () => {
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
      setMessages(prev => [...prev, { role: "assistant", content: "Voice recognition is not supported in your browser. Please try Chrome or Edge." }])
      return
    }

    const SpeechRecognitionClass = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognitionClass) return
    
    recognitionRef.current = new SpeechRecognitionClass()
    recognitionRef.current.continuous = false
    recognitionRef.current.interimResults = false
    recognitionRef.current.lang = "en-US"

    recognitionRef.current.onstart = () => {
      setIsListening(true)
    }

    recognitionRef.current.onresult = (event) => {
      const transcript = event.results[0][0].transcript
      setInput(transcript)
      handleSend(transcript, true)
    }

    recognitionRef.current.onerror = () => {
      setIsListening(false)
    }

    recognitionRef.current.onend = () => {
      setIsListening(false)
    }

    recognitionRef.current.start()
  }

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
      setIsListening(false)
    }
  }

  const stopSpeaking = () => {
    window.speechSynthesis.cancel()
    setIsSpeaking(false)
  }

  return (
    <Card className="p-0 overflow-hidden">
      <div className="bg-primary/10 px-4 py-3 border-b flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <Plant className="w-5 h-5 text-primary-foreground" weight="fill" />
          </div>
          <div>
            <p className="font-medium text-sm">Floramigo</p>
            <p className="text-xs text-muted-foreground">
              {isHandsFreeMode 
                ? (isAwake ? "🎤 Listening..." : "Say \"Hey Floramigo\"") 
                : selectedPlant 
                  ? `Helping with ${selectedPlant.name}` 
                  : "Your plant companion"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowHelp(!showHelp)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <Info weight="fill" className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Voice commands help</TooltipContent>
            </Tooltip>
          </TooltipProvider>
          
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant={isHandsFreeMode ? "default" : "ghost"}
                  size="sm"
                  onClick={toggleHandsFreeMode}
                  className={isHandsFreeMode ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}
                >
                  <Headset weight="fill" className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                {isHandsFreeMode ? "Disable hands-free mode" : "Enable hands-free mode"}
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setVoiceEnabled(!voiceEnabled)}
            className={voiceEnabled ? "text-primary" : "text-muted-foreground"}
          >
            {voiceEnabled ? (
              <SpeakerHigh weight="fill" className="w-4 h-4" />
            ) : (
              <WaveformSlash weight="fill" className="w-4 h-4" />
            )}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {showHelp && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-accent/50 border-b px-4 py-3"
          >
            <p className="text-sm font-medium mb-2">🎤 Voice Commands</p>
            <div className="grid grid-cols-2 gap-1 text-xs text-muted-foreground">
              {commands.map((cmd, i) => (
                <div key={i} className="flex items-center gap-1">
                  <span className="font-mono bg-background px-1 rounded">{cmd.patterns[0]}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-2 italic">
              Say "Hey Floramigo" to wake up in hands-free mode
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isHandsFreeMode && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={`px-4 py-2 flex items-center justify-center gap-2 ${isAwake ? "bg-primary/20" : "bg-muted"}`}
          >
            {isAwake ? (
              <>
                <div className="flex gap-0.5">
                  {[0, 1, 2, 3, 4].map(i => (
                    <motion.div
                      key={i}
                      className="w-1 bg-primary rounded-full"
                      animate={{ height: [6, 16, 6] }}
                      transition={{ duration: 0.4, repeat: Infinity, delay: i * 0.08 }}
                    />
                  ))}
                </div>
                <span className="text-xs font-medium text-primary">Listening actively...</span>
              </>
            ) : (
              <>
                <Headset className="w-4 h-4 text-muted-foreground animate-pulse" />
                <span className="text-xs text-muted-foreground">Hands-free mode active • Say "Hey Floramigo"</span>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <ScrollArea className="h-[300px] p-4" ref={scrollRef}>
        <div className="space-y-4">
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                msg.role === "user" 
                  ? "bg-primary text-primary-foreground rounded-br-md" 
                  : "bg-muted text-foreground rounded-bl-md"
              }`}>
                {msg.isVoice && <Microphone className="w-3 h-3 inline mr-1 opacity-60" />}
                <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
              </div>
            </motion.div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-muted rounded-2xl rounded-bl-md px-4 py-2">
                <SpinnerGap className="w-5 h-5 animate-spin text-muted-foreground" />
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      <div className="p-4 border-t bg-card space-y-3">
        <AnimatePresence>
          {isListening && !isHandsFreeMode && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="flex items-center justify-center gap-2 py-2"
            >
              <div className="flex gap-1">
                {[0, 1, 2, 3, 4].map(i => (
                  <motion.div
                    key={i}
                    className="w-1 bg-primary rounded-full"
                    animate={{
                      height: [8, 24, 8],
                    }}
                    transition={{
                      duration: 0.5,
                      repeat: Infinity,
                      delay: i * 0.1,
                    }}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground ml-2">Listening...</span>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={(e) => { e.preventDefault(); handleSend() }} className="flex gap-2">
          <Input
            id="chat-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={isHandsFreeMode ? "Hands-free mode active..." : "Ask about plant care or tap mic..."}
            className="flex-1"
            disabled={isLoading || isListening || isHandsFreeMode}
          />
          
          {isSpeaking ? (
            <Button type="button" variant="outline" onClick={stopSpeaking}>
              <Stop weight="fill" className="w-5 h-5" />
            </Button>
          ) : isListening && !isHandsFreeMode ? (
            <Button type="button" variant="destructive" onClick={stopListening}>
              <MicrophoneSlash weight="fill" className="w-5 h-5" />
            </Button>
          ) : (
            <Button 
              type="button" 
              variant={isHandsFreeMode ? "secondary" : "outline"} 
              onClick={isHandsFreeMode ? toggleHandsFreeMode : startListening} 
              disabled={isLoading}
            >
              {isHandsFreeMode ? (
                <Headset weight="fill" className="w-5 h-5" />
              ) : (
                <Microphone weight="fill" className="w-5 h-5" />
              )}
            </Button>
          )}
          
          <Button type="submit" disabled={isLoading || !input.trim() || isListening || isHandsFreeMode}>
            <PaperPlaneRight weight="fill" className="w-5 h-5" />
          </Button>
        </form>
      </div>
    </Card>
  )
}
