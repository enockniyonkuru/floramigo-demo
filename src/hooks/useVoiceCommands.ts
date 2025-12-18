import { useCallback, useRef, useState, useEffect } from "react"

type SpeechRecognitionType = InstanceType<NonNullable<typeof window.SpeechRecognition | typeof window.webkitSpeechRecognition>>

export interface VoiceCommand {
  patterns: string[]
  action: string
  description: string
}

const WAKE_WORDS = ["hey floramigo", "hey flora", "ok floramigo", "floramigo"]

const VOICE_COMMANDS: VoiceCommand[] = [
  { patterns: ["go to chat", "open chat", "chat mode"], action: "nav:chat", description: "Navigate to Chat" },
  { patterns: ["go to plants", "show plants", "my plants", "plant list"], action: "nav:plants", description: "Navigate to Plants" },
  { patterns: ["go to monitor", "show sensors", "check sensors", "monitoring"], action: "nav:sensors", description: "Navigate to Monitor" },
  { patterns: ["go to wellness", "wellness mode", "how am i feeling", "mindful mode"], action: "nav:wellness", description: "Navigate to Wellness" },
  { patterns: ["go to vision", "take photo", "camera", "analyze plant"], action: "nav:vision", description: "Navigate to Vision" },
  { patterns: ["stop listening", "stop", "cancel", "nevermind"], action: "stop", description: "Stop listening" },
  { patterns: ["what can you do", "help", "commands", "voice commands"], action: "help", description: "Show help" },
  { patterns: ["mute", "be quiet", "silence"], action: "mute", description: "Mute voice responses" },
  { patterns: ["unmute", "speak", "talk to me"], action: "unmute", description: "Unmute voice responses" },
]

interface UseVoiceCommandsOptions {
  onCommand: (action: string, transcript: string) => void
  onTranscript: (transcript: string) => void
  onListeningChange: (isListening: boolean) => void
  onWakeWordDetected?: () => void
  enabled?: boolean
}

export function useVoiceCommands({
  onCommand,
  onTranscript,
  onListeningChange,
  onWakeWordDetected,
  enabled = true
}: UseVoiceCommandsOptions) {
  const [isHandsFreeMode, setIsHandsFreeMode] = useState(false)
  const [isAwake, setIsAwake] = useState(false)
  const recognitionRef = useRef<SpeechRecognitionType | null>(null)
  const awakeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const isListeningRef = useRef(false)
  const isHandsFreeModeRef = useRef(false)
  const isAwakeRef = useRef(false)

  useEffect(() => {
    isHandsFreeModeRef.current = isHandsFreeMode
  }, [isHandsFreeMode])

  useEffect(() => {
    isAwakeRef.current = isAwake
  }, [isAwake])

  const resetAwakeTimeout = useCallback(() => {
    if (awakeTimeoutRef.current) {
      clearTimeout(awakeTimeoutRef.current)
    }
    awakeTimeoutRef.current = setTimeout(() => {
      setIsAwake(false)
    }, 10000)
  }, [])

  const detectWakeWord = useCallback((transcript: string): boolean => {
    const lower = transcript.toLowerCase().trim()
    return WAKE_WORDS.some(wake => lower.includes(wake))
  }, [])

  const extractCommandAfterWakeWord = useCallback((transcript: string): string => {
    const lower = transcript.toLowerCase()
    for (const wake of WAKE_WORDS) {
      const index = lower.indexOf(wake)
      if (index !== -1) {
        return transcript.slice(index + wake.length).trim()
      }
    }
    return transcript
  }, [])

  const matchCommand = useCallback((transcript: string): VoiceCommand | null => {
    const lower = transcript.toLowerCase().trim()
    for (const cmd of VOICE_COMMANDS) {
      for (const pattern of cmd.patterns) {
        if (lower.includes(pattern)) {
          return cmd
        }
      }
    }
    return null
  }, [])

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.abort()
      recognitionRef.current = null
    }
    isListeningRef.current = false
    onListeningChange(false)
  }, [onListeningChange])

  const startContinuousListening = useCallback(() => {
    if (!enabled) return
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
      return
    }

    const SpeechRecognitionClass = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognitionClass) return

    if (recognitionRef.current) {
      recognitionRef.current.abort()
    }

    recognitionRef.current = new SpeechRecognitionClass()
    recognitionRef.current.continuous = true
    recognitionRef.current.interimResults = false
    recognitionRef.current.lang = "en-US"

    recognitionRef.current.onstart = () => {
      isListeningRef.current = true
      onListeningChange(true)
    }

    recognitionRef.current.onresult = (event) => {
      const lastResult = event.results[event.results.length - 1]
      if (!lastResult.isFinal) return
      
      const transcript = lastResult[0].transcript.trim()
      
      if (!isAwakeRef.current) {
        if (detectWakeWord(transcript)) {
          setIsAwake(true)
          onWakeWordDetected?.()
          resetAwakeTimeout()
          
          const afterWake = extractCommandAfterWakeWord(transcript)
          if (afterWake) {
            const command = matchCommand(afterWake)
            if (command) {
              onCommand(command.action, afterWake)
              if (command.action === "stop") {
                setIsAwake(false)
              }
            } else {
              onTranscript(afterWake)
            }
          }
        }
      } else {
        resetAwakeTimeout()
        const command = matchCommand(transcript)
        if (command) {
          onCommand(command.action, transcript)
          if (command.action === "stop") {
            setIsAwake(false)
          }
        } else {
          onTranscript(transcript)
        }
      }
    }

    recognitionRef.current.onerror = (event: Event & { error?: string }) => {
      if (event.error !== "aborted" && event.error !== "no-speech") {
        console.error("Speech recognition error:", event.error)
      }
      isListeningRef.current = false
      onListeningChange(false)
      if (isHandsFreeModeRef.current && event.error !== "aborted") {
        setTimeout(() => {
          if (isHandsFreeModeRef.current && !isListeningRef.current) {
            startContinuousListening()
          }
        }, 1000)
      }
    }

    recognitionRef.current.onend = () => {
      isListeningRef.current = false
      onListeningChange(false)
      if (isHandsFreeModeRef.current) {
        setTimeout(() => {
          if (isHandsFreeModeRef.current) {
            startContinuousListening()
          }
        }, 500)
      }
    }

    try {
      recognitionRef.current.start()
    } catch (e) {
      console.error("Failed to start recognition:", e)
    }
  }, [enabled, detectWakeWord, extractCommandAfterWakeWord, matchCommand, onCommand, onTranscript, onListeningChange, onWakeWordDetected, resetAwakeTimeout])

  const toggleHandsFreeMode = useCallback(() => {
    if (isHandsFreeModeRef.current) {
      isHandsFreeModeRef.current = false
      setIsHandsFreeMode(false)
      setIsAwake(false)
      stopListening()
    } else {
      isHandsFreeModeRef.current = true
      setIsHandsFreeMode(true)
      startContinuousListening()
    }
  }, [stopListening, startContinuousListening])

  useEffect(() => {
    if (isHandsFreeModeRef.current && !isListeningRef.current) {
      startContinuousListening()
    }
  }, [isHandsFreeMode, startContinuousListening])

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort()
      }
      if (awakeTimeoutRef.current) {
        clearTimeout(awakeTimeoutRef.current)
      }
    }
  }, [])

  return {
    isHandsFreeMode,
    isAwake,
    toggleHandsFreeMode,
    stopListening,
    commands: VOICE_COMMANDS,
    wakeWords: WAKE_WORDS
  }
}

export { VOICE_COMMANDS }
