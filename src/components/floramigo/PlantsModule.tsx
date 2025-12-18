import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Plus, Check, MagnifyingGlass, X, Drop, Calendar, Leaf } from "@phosphor-icons/react"
import { Plant, plants, searchPlants, getDifficultyColor } from "@/lib/plants"

interface PlantsModuleProps {
  myPlants: Plant[]
  onAddPlant: (plant: Plant) => void
  onRemovePlant: (id: string) => void
  onSelectPlant: (plant: Plant) => void
}

export default function PlantsModule({ myPlants, onAddPlant, onRemovePlant, onSelectPlant }: PlantsModuleProps) {
  const [search, setSearch] = useState("")
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null)
  const filtered = search ? searchPlants(search) : plants

  const isOwned = (id: string) => myPlants.some(p => p.id === id)

  return (
    <div className="space-y-6">
      {myPlants.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-display">My Plants</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {myPlants.map(plant => (
                <Badge key={plant.id} variant="secondary" className="px-3 py-2 text-sm gap-2 cursor-pointer hover:bg-secondary/80" onClick={() => onSelectPlant(plant)}>
                  <span>{plant.image}</span>
                  <span>{plant.name}</span>
                  <button onClick={(e) => { e.stopPropagation(); onRemovePlant(plant.id) }} className="ml-1 hover:text-destructive">
                    <X weight="bold" className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-display">Plant Database</CardTitle>
          <div className="relative mt-2">
            <MagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              id="plant-search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search plants..."
              className="pl-9"
            />
          </div>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[400px] pr-4">
            <div className="grid gap-3">
              {filtered.map(plant => (
                <div 
                  key={plant.id} 
                  className="flex items-center gap-4 p-3 rounded-lg border bg-card hover:bg-muted/50 transition-colors cursor-pointer"
                  onClick={() => setSelectedPlant(plant)}
                >
                  <div className="text-3xl">{plant.image}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-medium">{plant.name}</p>
                      <Badge className={`text-xs ${getDifficultyColor(plant.difficulty)}`}>
                        {plant.difficulty}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{plant.type} • {plant.light}</p>
                    <div className="flex gap-2 mt-1 flex-wrap">
                      <Badge variant="outline" className="text-xs">
                        <Drop weight="fill" className="w-3 h-3 mr-1 text-blue-500" />
                        {plant.watering?.frequency || "Check moisture"}
                      </Badge>
                      <Badge variant="outline" className="text-xs">🌡️ {plant.temperature?.min || 60}-{plant.temperature?.max || 80}°F</Badge>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant={isOwned(plant.id) ? "secondary" : "default"}
                    onClick={(e) => { e.stopPropagation(); isOwned(plant.id) ? onRemovePlant(plant.id) : onAddPlant(plant) }}
                  >
                    {isOwned(plant.id) ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </Button>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      <Dialog open={!!selectedPlant} onOpenChange={() => setSelectedPlant(null)}>
        {selectedPlant && (
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 font-display">
                <span className="text-4xl">{selectedPlant.image}</span>
                <div>
                  <p>{selectedPlant.name}</p>
                  <p className="text-sm font-normal text-muted-foreground">{selectedPlant.type}</p>
                </div>
              </DialogTitle>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Leaf weight="fill" className="w-5 h-5 text-primary" />
                <span className="font-medium">Care Difficulty:</span>
                <Badge className={getDifficultyColor(selectedPlant.difficulty)}>
                  {selectedPlant.difficulty}
                </Badge>
              </div>

              <div className="bg-muted/50 rounded-lg p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <Calendar weight="fill" className="w-5 h-5 text-primary" />
                  <span className="font-medium">Watering Schedule</span>
                </div>
                <div className="pl-7 space-y-2">
                  <div className="flex items-center gap-2">
                    <Drop weight="fill" className="w-4 h-4 text-blue-500" />
                    <span className="text-sm">{selectedPlant.watering?.frequency || "Check soil moisture"}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    ❄️ {selectedPlant.watering?.seasonalNotes || "Reduce watering in winter"}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-muted/50 rounded-lg p-3">
                  <p className="text-muted-foreground mb-1">💧 Moisture</p>
                  <p className="font-medium">{selectedPlant.moisture?.min || 30}-{selectedPlant.moisture?.max || 60}%</p>
                </div>
                <div className="bg-muted/50 rounded-lg p-3">
                  <p className="text-muted-foreground mb-1">🌡️ Temperature</p>
                  <p className="font-medium">{selectedPlant.temperature?.min || 60}-{selectedPlant.temperature?.max || 80}°F</p>
                </div>
                <div className="bg-muted/50 rounded-lg p-3">
                  <p className="text-muted-foreground mb-1">💨 Humidity</p>
                  <p className="font-medium">{selectedPlant.humidity?.min || 40}-{selectedPlant.humidity?.max || 60}%</p>
                </div>
                <div className="bg-muted/50 rounded-lg p-3">
                  <p className="text-muted-foreground mb-1">☀️ Light</p>
                  <p className="font-medium text-xs">{selectedPlant.light || "Medium"}</p>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium mb-2">⚠️ Common Issues</p>
                <div className="flex flex-wrap gap-1">
                  {(selectedPlant.issues || []).map(issue => (
                    <Badge key={issue} variant="outline" className="text-xs">{issue}</Badge>
                  ))}
                </div>
              </div>

              <Button 
                className="w-full"
                variant={isOwned(selectedPlant.id) ? "secondary" : "default"}
                onClick={() => {
                  isOwned(selectedPlant.id) ? onRemovePlant(selectedPlant.id) : onAddPlant(selectedPlant)
                  setSelectedPlant(null)
                }}
              >
                {isOwned(selectedPlant.id) ? "Remove from My Plants" : "Add to My Plants"}
              </Button>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  )
}
