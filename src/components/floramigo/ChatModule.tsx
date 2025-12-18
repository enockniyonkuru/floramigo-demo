import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { PaperPlaneRight, Plant, SpinnerGap } from "@phosphor-icons/react"
import { Plant as PlantType, plants } from "@/lib/plants"

interface Message {
  role: "user" | "assistant"
  content: string
}

interface ChatModuleProps {
  myPlants: PlantType[]
  selectedPlant: PlantType | null
}

export default function ChatModule({ myPlants, selectedPlant }: ChatModuleProps) {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hi! I'm Floramigo, your plant care companion. 🌱 Ask me anything about caring for your plants, or tell me how you're feeling today." }
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSend = async () => {
    if (!input.trim() || isLoading) return
    const userMessage = input.trim()
    setInput("")
    setMessages(prev => [...prev, { role: "user", content: userMessage }])
    setIsLoading(true)

    try {
      const plantContext = selectedPlant 
        ? `The user's selected plant is: ${selectedPlant.name} (${selectedPlant.type}). Care needs: moisture ${selectedPlant.moisture.min}-${selectedPlant.moisture.max}%, light: ${selectedPlant.light}, temp: ${selectedPlant.temperature.min}-${selectedPlant.temperature.max}°F. Common issues: ${selectedPlant.issues.join(", ")}.`
        : myPlants.length > 0
        ? `User's plants: ${myPlants.map(p => p.name).join(", ")}.`
        : "User hasn't added any plants yet."

      const allPlantsInfo = plants.slice(0, 6).map(p => `${p.name}: ${p.type}, moisture ${p.moisture.min}-${p.moisture.max}%, light ${p.light}`).join("; ")

      const prompt = window.spark.llmPrompt`You are Floramigo, a friendly and knowledgeable plant care assistant. You combine plant expertise with emotional support.

Context: ${plantContext}
Plant database sample: ${allPlantsInfo}

Guidelines:
- Be warm, encouraging, and conversational
- Give specific, actionable plant care advice
- If user seems stressed, offer gentle support
- Keep responses concise (2-3 sentences max)
- Use plant metaphors when offering emotional support

User message: ${userMessage}`

      const response = await window.spark.llm(prompt, "gpt-4o")
      setMessages(prev => [...prev, { role: "assistant", content: response }])
    } catch {
      setMessages(prev => [...prev, { role: "assistant", content: "I'm having trouble connecting right now. Let me know what plant questions you have and I'll do my best to help! 🌿" }])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="p-0 overflow-hidden">
      <div className="bg-primary/10 px-4 py-3 border-b flex items-center gap-2">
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

      <ScrollArea className="h-[400px] p-4">
        <div className="space-y-4">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                msg.role === "user" 
                  ? "bg-primary text-primary-foreground rounded-br-md" 
                  : "bg-muted text-foreground rounded-bl-md"
              }`}>
                <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
              </div>
            </div>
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

      <div className="p-4 border-t bg-card">
        <form onSubmit={(e) => { e.preventDefault(); handleSend() }} className="flex gap-2">
          <Input
            id="chat-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about plant care or share how you're feeling..."
            className="flex-1"
            disabled={isLoading}
          />
          <Button type="submit" disabled={isLoading || !input.trim()}>
            <PaperPlaneRight weight="fill" className="w-5 h-5" />
          </Button>
        </form>
      </div>
    </Card>
  )
}
