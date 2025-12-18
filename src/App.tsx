import { useState } from "react"
import { useKV } from "@github/spark/hooks"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plant, ChatCircle, Leaf, Heart, Camera } from "@phosphor-icons/react"
import ChatModule from "@/components/floramigo/ChatModule"
import PlantsModule from "@/components/floramigo/PlantsModule"
import SensorsModule from "@/components/floramigo/SensorsModule"
import WellnessModule from "@/components/floramigo/WellnessModule"
import VisionModule from "@/components/floramigo/VisionModule"
import { Plant as PlantType } from "@/lib/plants"

export default function App() {
  const [activeTab, setActiveTab] = useState("chat")
  const [myPlants, setMyPlants] = useKV<PlantType[]>("my-plants", [])
  const [selectedPlant, setSelectedPlant] = useState<PlantType | null>(null)

  const handleAddPlant = (plant: PlantType) => {
    setMyPlants(current => {
      const list = current || []
      if (list.some(p => p.id === plant.id)) return list
      return [...list, plant]
    })
    setSelectedPlant(plant)
  }

  const handleRemovePlant = (plantId: string) => {
    setMyPlants(current => (current || []).filter(p => p.id !== plantId))
    if (selectedPlant?.id === plantId) setSelectedPlant(null)
  }

  return (
    <div className="min-h-screen bg-background bg-leaf-pattern">
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center animate-float">
            <Plant className="w-6 h-6 text-primary-foreground" weight="fill" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-semibold text-foreground">Floramigo</h1>
            <p className="text-sm text-muted-foreground">Your smart plant companion</p>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-6">
            <TabsTrigger value="chat" className="gap-2">
              <ChatCircle weight="fill" className="w-4 h-4" />
              <span className="hidden sm:inline">Chat</span>
            </TabsTrigger>
            <TabsTrigger value="plants" className="gap-2">
              <Leaf weight="fill" className="w-4 h-4" />
              <span className="hidden sm:inline">Plants</span>
            </TabsTrigger>
            <TabsTrigger value="sensors" className="gap-2">
              <Plant weight="fill" className="w-4 h-4" />
              <span className="hidden sm:inline">Monitor</span>
            </TabsTrigger>
            <TabsTrigger value="wellness" className="gap-2">
              <Heart weight="fill" className="w-4 h-4" />
              <span className="hidden sm:inline">Wellness</span>
            </TabsTrigger>
            <TabsTrigger value="vision" className="gap-2">
              <Camera weight="fill" className="w-4 h-4" />
              <span className="hidden sm:inline">Vision</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="chat">
            <ChatModule myPlants={myPlants || []} selectedPlant={selectedPlant} />
          </TabsContent>
          <TabsContent value="plants">
            <PlantsModule myPlants={myPlants || []} onAddPlant={handleAddPlant} onRemovePlant={handleRemovePlant} onSelectPlant={setSelectedPlant} />
          </TabsContent>
          <TabsContent value="sensors">
            <SensorsModule myPlants={myPlants || []} selectedPlant={selectedPlant} onSelectPlant={setSelectedPlant} />
          </TabsContent>
          <TabsContent value="wellness">
            <WellnessModule />
          </TabsContent>
          <TabsContent value="vision">
            <VisionModule myPlants={myPlants || []} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
