import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Heart, SmileyMeh, SmileySad, Smiley, SmileyXEyes } from "@phosphor-icons/react"
import { wellnessPrompts, getPromptByMood } from "@/lib/wellness"

const moods = [
  { id: "happy", label: "Happy", icon: Smiley, color: "text-green-500" },
  { id: "calm", label: "Calm", icon: Heart, color: "text-blue-400" },
  { id: "stressed", label: "Stressed", icon: SmileyMeh, color: "text-yellow-500" },
  { id: "anxious", label: "Anxious", icon: SmileyXEyes, color: "text-orange-500" },
  { id: "sad", label: "Sad", icon: SmileySad, color: "text-purple-400" },
]

export default function WellnessModule() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null)
  const [journalEntry, setJournalEntry] = useState("")
  const [showAffirmation, setShowAffirmation] = useState(false)

  const currentPrompt = selectedMood ? getPromptByMood(selectedMood) : null

  const handleMoodSelect = (mood: string) => {
    setSelectedMood(mood)
    setShowAffirmation(false)
    setJournalEntry("")
  }

  const handleReflect = () => {
    setShowAffirmation(true)
  }

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-accent/20 to-primary/10">
        <CardHeader>
          <CardTitle className="font-display text-xl flex items-center gap-2">
            <Heart className="w-6 h-6 text-accent" weight="fill" />
            Mindful Moment
          </CardTitle>
          <p className="text-sm text-muted-foreground">Take a breath. How are you feeling right now?</p>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap justify-center gap-3">
            {moods.map(mood => (
              <Button
                key={mood.id}
                variant={selectedMood === mood.id ? "default" : "outline"}
                className="flex-col h-auto py-3 px-4 gap-1"
                onClick={() => handleMoodSelect(mood.id)}
              >
                <mood.icon className={`w-6 h-6 ${selectedMood === mood.id ? "text-primary-foreground" : mood.color}`} weight="fill" />
                <span className="text-xs">{mood.label}</span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {currentPrompt && (
        <Card className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <CardContent className="pt-6 space-y-4">
            <div className="text-center space-y-4">
              <p className="text-lg leading-relaxed">{currentPrompt.prompt}</p>
              
              <Textarea
                id="journal-entry"
                value={journalEntry}
                onChange={(e) => setJournalEntry(e.target.value)}
                placeholder="Write your thoughts here... (optional)"
                className="min-h-[100px] resize-none"
              />
              
              <Button onClick={handleReflect} className="mt-4">
                Complete Reflection
              </Button>
            </div>

            {showAffirmation && (
              <div className="mt-6 p-4 rounded-lg bg-primary/10 text-center animate-in fade-in duration-700">
                <p className="text-sm text-muted-foreground mb-2">Remember:</p>
                <p className="font-display text-lg text-primary">{currentPrompt.affirmation}</p>
                <p className="text-sm text-muted-foreground mt-4">🌱 Now, why not check on your plants? Caring for them can be calming too.</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {!selectedMood && (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center text-muted-foreground">
              <p className="text-4xl mb-4">🌿</p>
              <p>Select how you're feeling to receive a personalized reflection prompt.</p>
              <p className="text-sm mt-2">Plant care and self-care go hand in hand.</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
