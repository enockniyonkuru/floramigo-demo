import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Plus, Check, MagnifyingGlass, X } from "@phosphor-icons/react"
import { Plant, plants, searchPlants } from "@/lib/plants"

interface PlantsModuleProps {
  myPlants: Plant[]
  onAddPlant: (plant: Plant) => void
  onRemovePlant: (id: string) => void
  onSelectPlant: (plant: Plant) => void
}

export default function PlantsModule({ myPlants, onAddPlant, onRemovePlant, onSelectPlant }: PlantsModuleProps) {
  const [search, setSearch] = useState("")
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
                <div key={plant.id} className="flex items-center gap-4 p-3 rounded-lg border bg-card hover:bg-muted/50 transition-colors">
                  <div className="text-3xl">{plant.image}</div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium">{plant.name}</p>
                    <p className="text-sm text-muted-foreground">{plant.type} • {plant.light}</p>
                    <div className="flex gap-2 mt-1 flex-wrap">
                      <Badge variant="outline" className="text-xs">💧 {plant.moisture.min}-{plant.moisture.max}%</Badge>
                      <Badge variant="outline" className="text-xs">🌡️ {plant.temperature.min}-{plant.temperature.max}°F</Badge>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant={isOwned(plant.id) ? "secondary" : "default"}
                    onClick={() => isOwned(plant.id) ? onRemovePlant(plant.id) : onAddPlant(plant)}
                  >
                    {isOwned(plant.id) ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </Button>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  )
}
