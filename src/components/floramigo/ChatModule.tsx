import { useState, useRef, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { PaperPlaneRight, Plant, SpinnerGap, Microphone, MicrophoneSlash, SpeakerHigh, Stop } from "@phosphor-icons/react"
import { Plant as PlantType, plants } from "@/lib/plants"
import { motion, AnimatePresence } from "framer-motion"

type SpeechRecognitionType = InstanceType<NonNullable<typeof window.SpeechRecognition | typeof window.webkitSpeechRecognition>>

interface Message {
  role: "user" | "assistant"
  content: string
  isVoice?: boolean
}

interface ChatModuleProps {
  myPlants: PlantType[]
  selectedPlant: PlantType | null
}

export default function ChatModule({ myPlants, selectedPlant }: ChatModuleProps) {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hi! I'm Floramigo, your plant care companion. 🌱 Ask me anything about caring for your plants, or tell me how you're feeling today. You can type or use voice!" }
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [voiceEnabled, setVoiceEnabled] = useState(true)
  const recognitionRef = useRef<SpeechRecognitionType | null>(null)
  const synthesisRef = useRef<SpeechSynthesisUtterance | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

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

  const speakResponse = (text: string) => {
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
  }

  const stopSpeaking = () => {
    window.speechSynthesis.cancel()
    setIsSpeaking(false)
  }

  const handleSend = async (messageText?: string, fromVoice = false) => {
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
              {selectedPlant ? `Helping with ${selectedPlant.name}` : "Your plant companion"}
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setVoiceEnabled(!voiceEnabled)}
          className={voiceEnabled ? "text-primary" : "text-muted-foreground"}
        >
          <SpeakerHigh weight="fill" className="w-4 h-4" />
        </Button>
      </div>

      <ScrollArea className="h-[350px] p-4" ref={scrollRef}>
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
          {isListening && (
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
            placeholder="Ask about plant care or tap mic to speak..."
            className="flex-1"
            disabled={isLoading || isListening}
          />
          
          {isSpeaking ? (
            <Button type="button" variant="outline" onClick={stopSpeaking}>
              <Stop weight="fill" className="w-5 h-5" />
            </Button>
          ) : isListening ? (
            <Button type="button" variant="destructive" onClick={stopListening}>
              <MicrophoneSlash weight="fill" className="w-5 h-5" />
            </Button>
          ) : (
            <Button type="button" variant="outline" onClick={startListening} disabled={isLoading}>
              <Microphone weight="fill" className="w-5 h-5" />
            </Button>
          )}
          
          <Button type="submit" disabled={isLoading || !input.trim() || isListening}>
            <PaperPlaneRight weight="fill" className="w-5 h-5" />
          </Button>
        </form>
      </div>
    </Card>
  )
}
