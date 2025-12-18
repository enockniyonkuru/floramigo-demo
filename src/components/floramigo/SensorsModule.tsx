import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Drop, Sun, Thermometer, CloudRain, Warning } from "@phosphor-icons/react"
import { Plant } from "@/lib/plants"
import { useSensorSimulation, getSensorStatus, getSensorAdvice } from "@/lib/sensors"

interface SensorsModuleProps {
  myPlants: Plant[]
  selectedPlant: Plant | null
  onSelectPlant: (plant: Plant | null) => void
}

export default function SensorsModule({ myPlants, selectedPlant, onSelectPlant }: SensorsModuleProps) {
  const sensorData = useSensorSimulation(selectedPlant)

  if (myPlants.length === 0) {
    return (
      <Card className="p-8 text-center">
        <div className="text-4xl mb-4">🌱</div>
        <p className="text-muted-foreground">Add plants from the Plants tab to start monitoring!</p>
      </Card>
    )
  }

  const plant = selectedPlant || myPlants[0]
  const moistureStatus = getSensorStatus(sensorData.moisture, plant.moisture.min, plant.moisture.max)
  const tempStatus = getSensorStatus(sensorData.temperature, plant.temperature.min, plant.temperature.max)
  const humidityStatus = getSensorStatus(sensorData.humidity, plant.humidity.min, plant.humidity.max)
  const lightStatus = sensorData.light > 30 ? "good" : sensorData.light > 15 ? "warning" : "critical"

  const statusColor = (s: string) => s === "good" ? "bg-primary" : s === "warning" ? "bg-yellow-500" : "bg-destructive"

  const sensors = [
    { icon: Drop, label: "Moisture", value: sensorData.moisture, unit: "%", status: moistureStatus, advice: getSensorAdvice("Moisture", moistureStatus, sensorData.moisture), color: "text-blue-500" },
    { icon: Sun, label: "Light", value: sensorData.light, unit: "%", status: lightStatus, advice: getSensorAdvice("Light", lightStatus, sensorData.light), color: "text-yellow-500" },
    { icon: Thermometer, label: "Temperature", value: Math.round(sensorData.temperature), unit: "°F", status: tempStatus, advice: getSensorAdvice("Temperature", tempStatus, sensorData.temperature), color: "text-red-400" },
    { icon: CloudRain, label: "Humidity", value: Math.round(sensorData.humidity), unit: "%", status: humidityStatus, advice: getSensorAdvice("Humidity", humidityStatus, sensorData.humidity), color: "text-cyan-500" },
  ]

  const alerts = sensors.filter(s => s.status !== "good")

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Select value={plant.id} onValueChange={(id) => onSelectPlant(myPlants.find(p => p.id === id) || null)}>
          <SelectTrigger className="w-[200px]" id="plant-select">
            <SelectValue placeholder="Select plant" />
          </SelectTrigger>
          <SelectContent>
            {myPlants.map(p => (
              <SelectItem key={p.id} value={p.id}>{p.image} {p.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <p className="text-sm text-muted-foreground">Live sensor data (simulated)</p>
      </div>

      {alerts.length > 0 && (
        <Card className="border-yellow-500/50 bg-yellow-50">
          <CardContent className="pt-4">
            <div className="flex items-start gap-3">
              <Warning className="w-5 h-5 text-yellow-600 mt-0.5" weight="fill" />
              <div className="space-y-1">
                {alerts.map(a => (
                  <p key={a.label} className="text-sm text-yellow-800">{a.advice}</p>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-2 gap-4">
        {sensors.map(sensor => (
          <Card key={sensor.label}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <sensor.icon className={`w-5 h-5 ${sensor.color}`} weight="fill" />
                  <CardTitle className="text-sm font-medium">{sensor.label}</CardTitle>
                </div>
                <Badge variant="outline" className={`${statusColor(sensor.status)} text-white border-0 text-xs`}>
                  {sensor.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-semibold mb-2">
                {sensor.value}<span className="text-lg text-muted-foreground">{sensor.unit}</span>
              </div>
              <Progress value={sensor.value} className="h-2" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
