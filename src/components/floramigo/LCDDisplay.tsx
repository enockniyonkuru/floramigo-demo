import { Card } from "@/components/ui/card"
import { Plant } from "@/lib/plants"
import { SensorData } from "@/lib/sensors"
import { Drop, Sun, Thermometer, CloudRain, SmileyMeh, Smiley, SmileySad, Heart } from "@phosphor-icons/react"

interface LCDDisplayProps {
  plant: Plant | null
  sensorData: SensorData
  className?: string
}

export default function LCDDisplay({ plant, sensorData, className = "" }: LCDDisplayProps) {
  const getPlantMood = () => {
    if (!plant) return { icon: SmileyMeh, mood: "waiting", color: "text-gray-400" }
    
    const moistureOk = sensorData.moisture >= (plant.moisture?.min || 30) && sensorData.moisture <= (plant.moisture?.max || 60)
    const tempOk = sensorData.temperature >= (plant.temperature?.min || 60) && sensorData.temperature <= (plant.temperature?.max || 80)
    const humidityOk = sensorData.humidity >= (plant.humidity?.min || 40) && sensorData.humidity <= (plant.humidity?.max || 60)
    
    const score = [moistureOk, tempOk, humidityOk].filter(Boolean).length
    
    if (score === 3) return { icon: Smiley, mood: "happy", color: "text-green-400" }
    if (score >= 2) return { icon: SmileyMeh, mood: "okay", color: "text-yellow-400" }
    return { icon: SmileySad, mood: "needs care", color: "text-red-400" }
  }

  const mood = getPlantMood()
  const MoodIcon = mood.icon

  const formatTime = () => {
    const now = new Date()
    return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  const getStatusMessage = () => {
    if (!plant) return "Add a plant to start!"
    
    if (sensorData.moisture < (plant.moisture?.min || 30)) return "I'm thirsty! 💧"
    if (sensorData.moisture > (plant.moisture?.max || 60)) return "Too much water!"
    if (sensorData.temperature < (plant.temperature?.min || 60)) return "Brrr... cold! ❄️"
    if (sensorData.temperature > (plant.temperature?.max || 80)) return "Too hot! 🔥"
    if (sensorData.humidity < (plant.humidity?.min || 40)) return "Need humidity"
    
    return "I'm happy! 🌱"
  }

  return (
    <Card className={`bg-gray-900 border-gray-700 p-4 ${className}`}>
      <div className="bg-[#1a3a1a] rounded-lg p-4 font-mono text-green-400 shadow-inner border border-gray-800">
        <div className="flex justify-between items-start mb-3">
          <div className="text-xs opacity-70">FLORAMIGO</div>
          <div className="text-xs opacity-70">{formatTime()}</div>
        </div>

        <div className="flex items-center justify-center gap-3 mb-4">
          <MoodIcon className={`w-12 h-12 ${mood.color}`} weight="fill" />
          <div className="text-center">
            <div className="text-lg font-bold truncate max-w-[120px]">
              {plant?.name || "No Plant"}
            </div>
            <div className="text-xs opacity-80">{getStatusMessage()}</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="flex items-center gap-1">
            <Drop className="w-4 h-4 text-blue-400" weight="fill" />
            <span>{Math.round(sensorData.moisture)}%</span>
          </div>
          <div className="flex items-center gap-1">
            <Sun className="w-4 h-4 text-yellow-400" weight="fill" />
            <span>{Math.round(sensorData.light)}%</span>
          </div>
          <div className="flex items-center gap-1">
            <Thermometer className="w-4 h-4 text-red-400" weight="fill" />
            <span>{Math.round(sensorData.temperature)}°F</span>
          </div>
          <div className="flex items-center gap-1">
            <CloudRain className="w-4 h-4 text-cyan-400" weight="fill" />
            <span>{Math.round(sensorData.humidity)}%</span>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-green-900 flex items-center justify-between">
          <div className="flex items-center gap-1 text-xs">
            <Heart className="w-3 h-3 text-red-400" weight="fill" />
            <span className="opacity-70">wellness mode</span>
          </div>
          <div className="flex gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-green-700"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-green-700"></div>
          </div>
        </div>
      </div>
      
      <div className="text-center text-xs text-muted-foreground mt-2">
        Smart Pot LCD Display Preview
      </div>
    </Card>
  )
}
