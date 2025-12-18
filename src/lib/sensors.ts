import { useState, useEffect } from "react"
import { Plant } from "./plants"

export interface SensorData {
  moisture: number
  light: number
  temperature: number
  humidity: number
  timestamp: Date
}

export function useSensorSimulation(plant: Plant | null): SensorData {
  const [data, setData] = useState<SensorData>({
    moisture: 45,
    light: 60,
    temperature: 72,
    humidity: 50,
    timestamp: new Date()
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => ({
        moisture: Math.max(10, Math.min(90, prev.moisture + (Math.random() - 0.52) * 3)),
        light: Math.max(10, Math.min(100, prev.light + (Math.random() - 0.5) * 5)),
        temperature: Math.max(55, Math.min(90, prev.temperature + (Math.random() - 0.5) * 2)),
        humidity: Math.max(20, Math.min(80, prev.humidity + (Math.random() - 0.5) * 3)),
        timestamp: new Date()
      }))
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return data
}

export function getSensorStatus(value: number, min: number, max: number): "good" | "warning" | "critical" {
  if (value >= min && value <= max) return "good"
  if (value < min - 10 || value > max + 10) return "critical"
  return "warning"
}

export function getSensorAdvice(sensor: string, status: "good" | "warning" | "critical", value: number): string {
  if (status === "good") return `${sensor} is perfect!`
  if (sensor === "moisture" && value < 30) return "Your plant needs water soon"
  if (sensor === "moisture" && value > 70) return "Soil is too wet, let it dry"
  if (sensor === "light" && value < 30) return "Move to a brighter spot"
  if (sensor === "temperature" && value < 60) return "Too cold for most plants"
  if (sensor === "humidity" && value < 40) return "Consider misting or a humidifier"
  return `${sensor} needs attention`
}
