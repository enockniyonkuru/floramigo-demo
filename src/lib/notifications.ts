import { Plant } from "./plants"

export interface WateringReminder {
  id: string
  plantId: string
  plantName: string
  scheduledTime: Date
  message: string
  completed: boolean
}

export function calculateNextWatering(plant: Plant): Date {
  const now = new Date()
  const frequency = plant.watering?.frequency?.toLowerCase() || "weekly"
  
  let daysToAdd = 7
  if (frequency.includes("2-3 weeks")) daysToAdd = 14
  else if (frequency.includes("weekly")) daysToAdd = 7
  else if (frequency.includes("4-7 days")) daysToAdd = 5
  else if (frequency.includes("2-4 days")) daysToAdd = 3
  
  return new Date(now.getTime() + daysToAdd * 24 * 60 * 60 * 1000)
}

export function generateWateringMessage(plant: Plant): string {
  const frequency = plant.watering?.frequency || "regularly"
  const messages = [
    `Time to water your ${plant.name}! 💧`,
    `Your ${plant.name} is thirsty! Give it some love.`,
    `${plant.name} reminder: Check the soil moisture today.`,
    `Don't forget your ${plant.name}! Water ${frequency}.`,
    `🌱 ${plant.name} care check: Is it time for water?`
  ]
  return messages[Math.floor(Math.random() * messages.length)]
}

export function createReminder(plant: Plant): WateringReminder {
  return {
    id: `reminder-${plant.id}-${Date.now()}`,
    plantId: plant.id,
    plantName: plant.name,
    scheduledTime: calculateNextWatering(plant),
    message: generateWateringMessage(plant),
    completed: false
  }
}

export async function requestNotificationPermission(): Promise<boolean> {
  if (!("Notification" in window)) {
    return false
  }
  
  if (Notification.permission === "granted") {
    return true
  }
  
  if (Notification.permission !== "denied") {
    const permission = await Notification.requestPermission()
    return permission === "granted"
  }
  
  return false
}

export function showNotification(title: string, body: string, icon?: string): void {
  if (Notification.permission === "granted") {
    new Notification(title, {
      body,
      icon: icon || "/src/assets/images/Floramigo_Black_PNG.png",
      badge: "/src/assets/images/Floramigo_Black_PNG.png",
      tag: "floramigo-watering"
    })
  }
}

export function formatTimeUntil(date: Date): string {
  const now = new Date()
  const diff = date.getTime() - now.getTime()
  
  if (diff <= 0) return "Now"
  
  const hours = Math.floor(diff / (1000 * 60 * 60))
  const days = Math.floor(hours / 24)
  
  if (days > 0) return `in ${days} day${days > 1 ? "s" : ""}`
  if (hours > 0) return `in ${hours} hour${hours > 1 ? "s" : ""}`
  return "in less than an hour"
}
