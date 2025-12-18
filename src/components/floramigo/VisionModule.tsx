import { useState, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Camera, Upload, SpinnerGap, Leaf, PaperPlaneTilt } from "@phosphor-icons/react"
import { Plant } from "@/lib/plants"

interface VisionModuleProps {
  myPlants: Plant[]
}

export default function VisionModule({ myPlants }: VisionModuleProps) {
  const [image, setImage] = useState<string | null>(null)
  const [analysis, setAnalysis] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [description, setDescription] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setImage(event.target?.result as string)
        setAnalysis(null)
        setDescription("")
      }
      reader.readAsDataURL(file)
    }
  }

  const analyzeImage = async () => {
    if (!image) return
    setIsAnalyzing(true)

    try {
      const plantContext = myPlants.length > 0 
        ? `User's plants in their collection: ${myPlants.map(p => `${p.name} (${p.type}, difficulty: ${p.difficulty})`).join(", ")}`
        : "User hasn't added any plants to their collection yet"

      const userObservations = description.trim() 
        ? `User's observations about the image: "${description}"`
        : "The user did not provide any description of what they see."

      const prompt = `You are Floramigo's plant care assistant. A user has uploaded a photo of something and wants your help.

Context about their plant collection: ${plantContext}

${userObservations}

Based on what the user has described (or if they haven't described anything, provide general guidance), please:

1. If they described a plant or plant-related issue:
   - Provide helpful plant health insights based on their description
   - Give specific care recommendations
   - If they mentioned symptoms like yellowing leaves, brown spots, wilting, etc., diagnose possible causes
   - Suggest actionable next steps

2. If they haven't provided a description:
   - Ask them to describe what they see in their plant photo
   - Prompt them with helpful questions like: "What do the leaves look like?", "Any spots or discoloration?", "How does the soil feel?"
   - Explain that describing the plant helps you give better advice

3. If they described something that's clearly not a plant:
   - Politely note that you specialize in plant care
   - Encourage them to upload a plant photo instead
   - Keep it friendly and brief

Keep your response warm, conversational, and helpful. Use plant emojis 🌿🌱 when appropriate.`

      const response = await window.spark.llm(prompt, "gpt-4o")
      setAnalysis(response)
    } catch {
      setAnalysis("I couldn't complete the analysis right now. Try describing what you see in the Chat tab, and I'll help diagnose any issues! 🌿")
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
          <p className="text-sm text-muted-foreground">Upload a photo and describe what you see for personalized insights</p>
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
                  onClick={() => { setImage(null); setAnalysis(null); setDescription("") }}
                >
                  Change Photo
                </Button>
              </div>

              {!analysis && (
                <div className="space-y-3">
                  <div className="space-y-2">
                    <label htmlFor="plant-description" className="text-sm font-medium text-foreground">
                      Describe what you see <span className="text-muted-foreground">(optional but helpful!)</span>
                    </label>
                    <Textarea
                      id="plant-description"
                      placeholder="E.g., 'My monstera has some yellow spots on the lower leaves' or 'The leaves are drooping and the soil feels dry'"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="min-h-[80px] resize-none"
                    />
                  </div>
                  
                  <Button onClick={analyzeImage} disabled={isAnalyzing} className="w-full">
                    {isAnalyzing ? (
                      <>
                        <SpinnerGap className="w-4 h-4 mr-2 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <PaperPlaneTilt className="w-4 h-4 mr-2" weight="fill" />
                        Get Plant Insights
                      </>
                    )}
                  </Button>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {analysis && (
        <Card className="animate-in fade-in slide-in-from-bottom-4 duration-500 border-primary/30">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                <Leaf className="w-3 h-3 mr-1" weight="fill" />
                Plant Insights
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm leading-relaxed whitespace-pre-wrap">{analysis}</p>
            
            <div className="pt-2 border-t border-border">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => { setAnalysis(null); setDescription("") }}
                className="w-full"
              >
                Ask Another Question
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="bg-muted/30 border-dashed">
        <CardContent className="pt-4">
          <p className="text-xs text-muted-foreground text-center">
            💡 <strong>Tip:</strong> The more details you provide about what you observe (leaf color, soil moisture, light conditions), the better advice Floramigo can give!
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
