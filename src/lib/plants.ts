export interface Plant {
  id: string
  name: string
  type: string
  moisture: { min: number; max: number; unit: string }
  light: string
  temperature: { min: number; max: number; unit: string }
  humidity: { min: number; max: number }
  issues: string[]
  image: string
}

export const plants: Plant[] = [
  { id: "snake-plant", name: "Snake Plant", type: "Succulent", moisture: { min: 20, max: 40, unit: "%" }, light: "Low to Bright Indirect", temperature: { min: 60, max: 85, unit: "°F" }, humidity: { min: 30, max: 50 }, issues: ["Overwatering", "Root rot", "Cold damage"], image: "🪴" },
  { id: "pothos", name: "Pothos", type: "Vine", moisture: { min: 25, max: 50, unit: "%" }, light: "Low to Bright Indirect", temperature: { min: 60, max: 80, unit: "°F" }, humidity: { min: 40, max: 60 }, issues: ["Yellow leaves", "Root rot", "Leggy growth"], image: "🌿" },
  { id: "monstera", name: "Monstera Deliciosa", type: "Tropical", moisture: { min: 40, max: 60, unit: "%" }, light: "Bright Indirect", temperature: { min: 65, max: 85, unit: "°F" }, humidity: { min: 50, max: 70 }, issues: ["Brown tips", "No fenestration", "Overwatering"], image: "🌱" },
  { id: "peace-lily", name: "Peace Lily", type: "Flowering", moisture: { min: 50, max: 70, unit: "%" }, light: "Low to Medium", temperature: { min: 65, max: 80, unit: "°F" }, humidity: { min: 50, max: 70 }, issues: ["Drooping", "Brown tips", "No flowers"], image: "🪻" },
  { id: "fiddle-leaf", name: "Fiddle Leaf Fig", type: "Tree", moisture: { min: 40, max: 60, unit: "%" }, light: "Bright Indirect", temperature: { min: 60, max: 75, unit: "°F" }, humidity: { min: 50, max: 65 }, issues: ["Leaf drop", "Brown spots", "Root rot"], image: "🌳" },
  { id: "spider-plant", name: "Spider Plant", type: "Grass-like", moisture: { min: 30, max: 50, unit: "%" }, light: "Bright Indirect", temperature: { min: 55, max: 80, unit: "°F" }, humidity: { min: 40, max: 60 }, issues: ["Brown tips", "Pale leaves", "No babies"], image: "🌾" },
  { id: "aloe-vera", name: "Aloe Vera", type: "Succulent", moisture: { min: 10, max: 30, unit: "%" }, light: "Bright Direct", temperature: { min: 55, max: 80, unit: "°F" }, humidity: { min: 30, max: 50 }, issues: ["Mushy leaves", "Brown tips", "Leggy growth"], image: "🌵" },
  { id: "rubber-plant", name: "Rubber Plant", type: "Tree", moisture: { min: 40, max: 60, unit: "%" }, light: "Bright Indirect", temperature: { min: 60, max: 80, unit: "°F" }, humidity: { min: 40, max: 60 }, issues: ["Leaf drop", "Leggy growth", "Pests"], image: "🌲" },
  { id: "zz-plant", name: "ZZ Plant", type: "Tropical", moisture: { min: 20, max: 40, unit: "%" }, light: "Low to Bright Indirect", temperature: { min: 60, max: 75, unit: "°F" }, humidity: { min: 40, max: 50 }, issues: ["Yellow leaves", "Root rot", "Slow growth"], image: "🪴" },
  { id: "philodendron", name: "Philodendron", type: "Vine", moisture: { min: 40, max: 60, unit: "%" }, light: "Medium to Bright Indirect", temperature: { min: 65, max: 80, unit: "°F" }, humidity: { min: 50, max: 70 }, issues: ["Yellow leaves", "Leggy growth", "Root rot"], image: "🌿" },
  { id: "calathea", name: "Calathea", type: "Tropical", moisture: { min: 50, max: 70, unit: "%" }, light: "Medium Indirect", temperature: { min: 65, max: 80, unit: "°F" }, humidity: { min: 60, max: 80 }, issues: ["Crispy edges", "Curling leaves", "Fading patterns"], image: "🍃" },
  { id: "boston-fern", name: "Boston Fern", type: "Fern", moisture: { min: 50, max: 70, unit: "%" }, light: "Bright Indirect", temperature: { min: 60, max: 75, unit: "°F" }, humidity: { min: 60, max: 80 }, issues: ["Brown fronds", "Leaf drop", "Dry soil"], image: "🌿" },
]

export function getPlantById(id: string): Plant | undefined {
  return plants.find(p => p.id === id)
}

export function searchPlants(query: string): Plant[] {
  const q = query.toLowerCase()
  return plants.filter(p => 
    p.name.toLowerCase().includes(q) || 
    p.type.toLowerCase().includes(q)
  )
}
