import { useState, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Camera, Upload, SpinnerGap, Leaf } from "@phosphor-icons/react"
import { Plant } from "@/lib/plants"

interface VisionModuleProps {
  myPlants: Plant[]
}

export default function VisionModule({ myPlants }: VisionModuleProps) {
  const [image, setImage] = useState<string | null>(null)
  const [analysis, setAnalysis] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setImage(event.target?.result as string)
        setAnalysis(null)
      }
      reader.readAsDataURL(file)
    }
  }

  const analyzeImage = async () => {
    if (!image) return
    setIsAnalyzing(true)

    try {
      const plantContext = myPlants.length > 0 
        ? `User's plants: ${myPlants.map(p => `${p.name} (${p.type})`).join(", ")}`
        : "User hasn't specified their plants"

      const prompt = window.spark.llmPrompt`You are Floramigo's plant vision assistant. The user has uploaded an image for analysis.

Context: ${plantContext}

The user uploaded an image (base64 encoded). First, determine if this appears to be a plant or plant-related image based on the image data provided below.

Image data: ${image}

IMPORTANT INSTRUCTIONS:
1. If you can identify that this IS a plant or plant-related image:
   - Analyze the plant's health based on visible characteristics
   - Comment on leaf color, condition, any spots or damage you see
   - Provide specific care recommendations based on your observations
   - If you can identify the plant species, mention it

2. If this is NOT a plant (e.g., a person, object, animal, food, scenery without plants, etc.):
   - Politely let the user know that this doesn't appear to be a plant
   - Gently remind them that Floramigo specializes in plant care
   - Encourage them to upload a photo of their plant for helpful analysis
   - Keep your response friendly and brief (2-3 sentences)

Keep your response conversational and helpful. Use plant emojis 🌿🌱 only when discussing actual plants.`

      const response = await window.spark.llm(prompt, "gpt-4o")
      setAnalysis(response)
    } catch {
      setAnalysis("I couldn't complete the analysis right now. Try describing what you see in your plant in the Chat tab, and I'll help diagnose any issues! 🌿")
    } finally {
      setIsAnalyzing(false)
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-display text-xl flex items-center gap-2">
            <Camera className="w-6 h-6 text-accent" weight="fill" />
            Plant Vision Analysis
          </CardTitle>
          <p className="text-sm text-muted-foreground">Upload a photo of your plant for health insights</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
            id="plant-image-upload"
          />

          {!image ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer hover:border-primary/50 hover:bg-muted/50 transition-colors"
            >
              <Upload className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">Click to upload a plant photo</p>
              <p className="text-xs text-muted-foreground mt-1">JPG, PNG up to 10MB</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative rounded-xl overflow-hidden">
                <img src={image} alt="Uploaded plant" className="w-full h-64 object-cover" />
                <Button
                  variant="secondary"
                  size="sm"
                  className="absolute top-2 right-2"
                  onClick={() => { setImage(null); setAnalysis(null) }}
                >
                  Change Photo
                </Button>
              </div>

              {!analysis && (
                <Button onClick={analyzeImage} disabled={isAnalyzing} className="w-full">
                  {isAnalyzing ? (
                    <>
                      <SpinnerGap className="w-4 h-4 mr-2 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Leaf className="w-4 h-4 mr-2" weight="fill" />
                      Analyze Plant Health
                    </>
                  )}
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {analysis && (
        <Card className="animate-in fade-in slide-in-from-bottom-4 duration-500 border-primary/30">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-primary/10 text-primary">AI Analysis</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed whitespace-pre-wrap">{analysis}</p>
            <p className="text-xs text-muted-foreground mt-4">💡 For more detailed help, describe what you see in the Chat tab!</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
