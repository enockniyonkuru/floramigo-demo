import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Drop, Sun, Thermometer, CloudRain, Warning, DeviceMobile, Desktop } from "@phosphor-icons/react"
import { Plant } from "@/lib/plants"
import { useSensorSimulation, getSensorStatus, getSensorAdvice, loadSensorDataFromFile } from "@/lib/sensors"
import LCDDisplay from "./LCDDisplay"
import PhoneApp from "./PhoneApp"

interface SensorsModuleProps {
  myPlants: Plant[]
  selectedPlant: Plant | null
  onSelectPlant: (plant: Plant | null) => void
}

export default function SensorsModule({ myPlants, selectedPlant, onSelectPlant }: SensorsModuleProps) {
  const sensorData = useSensorSimulation(selectedPlant)
  const sensorFile = loadSensorDataFromFile()

  if (myPlants.length === 0) {
    return (
      <Card className="p-8 text-center">
        <div className="text-4xl mb-4">🌱</div>
        <p className="text-muted-foreground">Add plants from the Plants tab to start monitoring!</p>
      </Card>
    )
  }

  const plant = selectedPlant || myPlants[0]
  const moistureStatus = getSensorStatus(sensorData.moisture, plant.moisture?.min || 30, plant.moisture?.max || 60)
  const tempStatus = getSensorStatus(sensorData.temperature, plant.temperature?.min || 60, plant.temperature?.max || 80)
  const humidityStatus = getSensorStatus(sensorData.humidity, plant.humidity?.min || 40, plant.humidity?.max || 60)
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
    <Tabs defaultValue="dashboard" className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-4">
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
        
        <TabsList>
          <TabsTrigger value="dashboard" className="gap-1">
            <Desktop className="w-4 h-4" />
            <span className="hidden sm:inline">Dashboard</span>
          </TabsTrigger>
          <TabsTrigger value="lcd" className="gap-1">
            <span className="text-lg">📟</span>
            <span className="hidden sm:inline">LCD</span>
          </TabsTrigger>
          <TabsTrigger value="phone" className="gap-1">
            <DeviceMobile className="w-4 h-4" />
            <span className="hidden sm:inline">Phone</span>
          </TabsTrigger>
        </TabsList>
      </div>

      <TabsContent value="dashboard" className="space-y-4">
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

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Sensor Data Source (JSON)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-muted rounded-lg p-3 font-mono text-xs overflow-x-auto">
              <p className="text-muted-foreground mb-2">// Live sensors can update: src/lib/sensorData.json</p>
              <p>Devices: {sensorFile.devices.length}</p>
              <p>Update interval: {sensorFile.updateIntervalSeconds}s</p>
              <p>API endpoint: {sensorFile.apiEndpoint}</p>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="lcd">
        <div className="flex flex-col items-center gap-6">
          <LCDDisplay plant={plant} sensorData={sensorData} className="w-full max-w-xs" />
          <Card className="w-full">
            <CardHeader>
              <CardTitle className="text-sm">About the LCD Display</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-2">
              <p>This preview shows what will appear on your Floramigo smart pot's built-in LCD screen.</p>
              <p>The display updates in real-time showing moisture, light, temperature, and humidity readings along with your plant's current mood status.</p>
            </CardContent>
          </Card>
        </div>
      </TabsContent>

      <TabsContent value="phone">
        <div className="max-w-sm mx-auto">
          <PhoneApp 
            myPlants={myPlants} 
            selectedPlant={selectedPlant} 
            sensorData={sensorData}
            onSelectPlant={onSelectPlant}
          />
        </div>
      </TabsContent>
    </Tabs>
  )
}
