import { useState, useEffect } from "react"
import { Plant } from "./plants"
import sensorDataJson from "./sensorData.json"

export interface SensorData {
  moisture: number
  light: number
  temperature: number
  humidity: number
  timestamp: Date
}

export interface DeviceSensorData {
  deviceId: string
  plantId: string
  plantName: string
  location: string
  lastUpdated: string
  sensors: {
    moisture: number
    light: number
    temperature: number
    humidity: number
  }
  battery: number
  wifiStrength: number
  status: "online" | "offline"
}

export interface SensorDataFile {
  devices: DeviceSensorData[]
  updateIntervalSeconds: number
  apiEndpoint: string
  schemaVersion: string
}

export function loadSensorDataFromFile(): SensorDataFile {
  return sensorDataJson as SensorDataFile
}

export function getDeviceSensorData(plantId: string): DeviceSensorData | undefined {
  const data = loadSensorDataFromFile()
  return data.devices.find(d => d.plantId === plantId)
}

export function useSensorSimulation(plant: Plant | null): SensorData {
  const deviceData = plant ? getDeviceSensorData(plant.id) : undefined
  
  const [data, setData] = useState<SensorData>(() => {
    if (deviceData) {
      return {
        moisture: deviceData.sensors.moisture,
        light: deviceData.sensors.light,
        temperature: deviceData.sensors.temperature,
        humidity: deviceData.sensors.humidity,
        timestamp: new Date(deviceData.lastUpdated)
      }
    }
    return {
      moisture: 45,
      light: 60,
      temperature: 72,
      humidity: 50,
      timestamp: new Date()
    }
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

export function formatSensorDataForExport(data: SensorData, plantId: string, plantName: string): DeviceSensorData {
  return {
    deviceId: `pot-${Date.now()}`,
    plantId,
    plantName,
    location: "Home",
    lastUpdated: data.timestamp.toISOString(),
    sensors: {
      moisture: Math.round(data.moisture),
      light: Math.round(data.light),
      temperature: Math.round(data.temperature),
      humidity: Math.round(data.humidity)
    },
    battery: 100,
    wifiStrength: -40,
    status: "online"
  }
}
