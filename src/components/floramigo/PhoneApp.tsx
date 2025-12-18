import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Switch } from "@/components/ui/switch"
import { Progress } from "@/components/ui/progress"
import { 
  Bell, 
  BellRinging, 
  Drop, 
  Sun, 
  Thermometer, 
  CloudRain, 
  Plant,
  Gear,
  CaretRight,
  Leaf,
  Calendar,
  WifiHigh,
  BatteryFull
} from "@phosphor-icons/react"
import { Plant as PlantType } from "@/lib/plants"
import { SensorData } from "@/lib/sensors"
import { useKV } from "@github/spark/hooks"
import { 
  WateringReminder, 
  createReminder, 
  requestNotificationPermission, 
  showNotification,
  formatTimeUntil 
} from "@/lib/notifications"
import { motion, AnimatePresence } from "framer-motion"

interface PhoneAppProps {
  myPlants: PlantType[]
  selectedPlant: PlantType | null
  sensorData: SensorData
  onSelectPlant: (plant: PlantType | null) => void
}

export default function PhoneApp({ myPlants, selectedPlant, sensorData, onSelectPlant }: PhoneAppProps) {
  const [reminders, setReminders] = useKV<WateringReminder[]>("watering-reminders", [])
  const [notificationsEnabled, setNotificationsEnabled] = useKV<boolean>("notifications-enabled", false)
  const [showSettings, setShowSettings] = useState(false)
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 60000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (!notificationsEnabled) return
    
    const checkReminders = () => {
      const currentReminders = reminders || []
      currentReminders.forEach(reminder => {
        if (!reminder.completed && new Date(reminder.scheduledTime) <= new Date()) {
          showNotification("🌱 Floramigo Reminder", reminder.message)
          setReminders(current => 
            (current || []).map(r => 
              r.id === reminder.id ? { ...r, completed: true } : r
            )
          )
        }
      })
    }
    
    const interval = setInterval(checkReminders, 60000)
    checkReminders()
    return () => clearInterval(interval)
  }, [reminders, notificationsEnabled, setReminders])

  const handleEnableNotifications = async () => {
    const granted = await requestNotificationPermission()
    if (granted) {
      setNotificationsEnabled(true)
      myPlants.forEach(plant => {
        const existingReminder = (reminders || []).find(r => r.plantId === plant.id && !r.completed)
        if (!existingReminder) {
          const newReminder = createReminder(plant)
          setReminders(current => [...(current || []), newReminder])
        }
      })
    }
  }

  const addReminderForPlant = (plant: PlantType) => {
    const newReminder = createReminder(plant)
    setReminders(current => [...(current || []), newReminder])
    showNotification("🌱 Reminder Set", `I'll remind you to water ${plant.name}!`)
  }

  const dismissReminder = (reminderId: string) => {
    setReminders(current => (current || []).filter(r => r.id !== reminderId))
  }

  const plant = selectedPlant || (myPlants.length > 0 ? myPlants[0] : null)
  const activeReminders = (reminders || []).filter(r => !r.completed)

  return (
    <div className="space-y-4">
      <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-0 overflow-hidden">
        <div className="bg-gray-900 text-white px-4 py-2 flex items-center justify-between text-xs">
          <span>{currentTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
          <div className="flex items-center gap-2">
            <WifiHigh className="w-4 h-4" weight="fill" />
            <BatteryFull className="w-4 h-4" weight="fill" />
          </div>
        </div>
        
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <Leaf className="w-6 h-6 text-primary-foreground" weight="fill" />
              </div>
              <div>
                <CardTitle className="text-lg">Floramigo</CardTitle>
                <p className="text-xs text-muted-foreground">
                  {myPlants.length} plant{myPlants.length !== 1 ? "s" : ""} connected
                </p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setShowSettings(!showSettings)}>
              <Gear className="w-5 h-5" />
            </Button>
          </div>
        </CardHeader>

        <AnimatePresence>
          {showSettings && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <CardContent className="pt-0 border-t border-border mt-2">
                <div className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-2">
                    <Bell className="w-5 h-5 text-muted-foreground" />
                    <span className="text-sm">Push Notifications</span>
                  </div>
                  <Switch
                    id="notifications-switch"
                    checked={notificationsEnabled}
                    onCheckedChange={(checked) => {
                      if (checked) handleEnableNotifications()
                      else setNotificationsEnabled(false)
                    }}
                  />
                </div>
              </CardContent>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>

      {activeReminders.length > 0 && (
        <Card className="border-yellow-500/50 bg-yellow-50">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <BellRinging className="w-5 h-5 text-yellow-600" weight="fill" />
              <CardTitle className="text-sm text-yellow-800">Upcoming Reminders</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <ScrollArea className="max-h-[120px]">
              <div className="space-y-2">
                {activeReminders.map(reminder => (
                  <div key={reminder.id} className="flex items-center justify-between bg-white rounded-lg p-2 shadow-sm">
                    <div className="flex items-center gap-2">
                      <Drop className="w-4 h-4 text-blue-500" weight="fill" />
                      <div>
                        <p className="text-xs font-medium">{reminder.plantName}</p>
                        <p className="text-[10px] text-muted-foreground">
                          {formatTimeUntil(new Date(reminder.scheduledTime))}
                        </p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => dismissReminder(reminder.id)} className="h-6 text-xs">
                      Done
                    </Button>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      )}

      {plant && (
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{plant.image}</span>
                <div>
                  <CardTitle className="text-base">{plant.name}</CardTitle>
                  <p className="text-xs text-muted-foreground">{plant.type}</p>
                </div>
              </div>
              <Badge variant="outline" className="text-xs">
                {plant.difficulty}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-muted/50 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-2">
                  <Drop className="w-4 h-4 text-blue-500" weight="fill" />
                  <span className="text-xs text-muted-foreground">Moisture</span>
                </div>
                <div className="text-xl font-semibold">{Math.round(sensorData.moisture)}%</div>
                <Progress value={sensorData.moisture} className="h-1.5 mt-1" />
              </div>
              <div className="bg-muted/50 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-2">
                  <Sun className="w-4 h-4 text-yellow-500" weight="fill" />
                  <span className="text-xs text-muted-foreground">Light</span>
                </div>
                <div className="text-xl font-semibold">{Math.round(sensorData.light)}%</div>
                <Progress value={sensorData.light} className="h-1.5 mt-1" />
              </div>
              <div className="bg-muted/50 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-2">
                  <Thermometer className="w-4 h-4 text-red-400" weight="fill" />
                  <span className="text-xs text-muted-foreground">Temp</span>
                </div>
                <div className="text-xl font-semibold">{Math.round(sensorData.temperature)}°F</div>
              </div>
              <div className="bg-muted/50 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-2">
                  <CloudRain className="w-4 h-4 text-cyan-500" weight="fill" />
                  <span className="text-xs text-muted-foreground">Humidity</span>
                </div>
                <div className="text-xl font-semibold">{Math.round(sensorData.humidity)}%</div>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-primary/5 rounded-lg">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" />
                <div>
                  <p className="text-xs font-medium">Watering Schedule</p>
                  <p className="text-[10px] text-muted-foreground">{plant.watering?.frequency || "Check soil moisture"}</p>
                </div>
              </div>
              <Button 
                size="sm" 
                variant="outline" 
                onClick={() => addReminderForPlant(plant)}
                disabled={!notificationsEnabled}
                className="text-xs h-7"
              >
                <Bell className="w-3 h-3 mr-1" />
                Remind
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {myPlants.length > 1 && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Plant className="w-4 h-4" weight="fill" />
              My Plants
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="max-h-[150px]">
              <div className="space-y-2">
                {myPlants.map(p => (
                  <button
                    key={p.id}
                    onClick={() => onSelectPlant(p)}
                    className={`w-full flex items-center justify-between p-2 rounded-lg transition-colors ${
                      plant?.id === p.id ? "bg-primary/10" : "hover:bg-muted"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span>{p.image}</span>
                      <span className="text-sm">{p.name}</span>
                    </div>
                    <CaretRight className="w-4 h-4 text-muted-foreground" />
                  </button>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      )}

      {!notificationsEnabled && (
        <Card className="border-primary/30 bg-primary/5">
          <CardContent className="pt-4">
            <div className="text-center">
              <Bell className="w-8 h-8 mx-auto mb-2 text-primary" />
              <p className="text-sm font-medium mb-1">Enable Notifications</p>
              <p className="text-xs text-muted-foreground mb-3">
                Get reminders when your plants need watering
              </p>
              <Button size="sm" onClick={handleEnableNotifications}>
                Enable Now
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
