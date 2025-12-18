export type DifficultyLevel = "Easy" | "Moderate" | "Challenging" | "Expert"

export interface WateringSchedule {
  frequency: string
  seasonalNotes: string
}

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
  difficulty: DifficultyLevel
  watering: WateringSchedule
}

export function getDifficultyColor(difficulty: DifficultyLevel): string {
  const colors: Record<DifficultyLevel, string> = {
    "Easy": "bg-green-100 text-green-800",
    "Moderate": "bg-yellow-100 text-yellow-800",
    "Challenging": "bg-orange-100 text-orange-800",
    "Expert": "bg-red-100 text-red-800"
  }
  return colors[difficulty]
}

const W = {
  L: { frequency: "Every 2-3 weeks", seasonalNotes: "Monthly in winter" },
  M: { frequency: "Weekly", seasonalNotes: "Less in winter" },
  H: { frequency: "Every 4-7 days", seasonalNotes: "More in summer" },
  VH: { frequency: "Every 2-4 days", seasonalNotes: "Keep moist" },
}

type P = [string, string, string, { min: number; max: number; unit: string }, string, { min: number; max: number; unit: string }, { min: number; max: number }, string[], string, DifficultyLevel, WateringSchedule]

const data: P[] = [
  ["snake-plant", "Snake Plant", "Succulent", { min: 20, max: 40, unit: "%" }, "Low to Bright Indirect", { min: 60, max: 85, unit: "°F" }, { min: 30, max: 50 }, ["Overwatering", "Root rot", "Cold damage"], "🪴", "Easy", W.L],
  ["pothos", "Pothos", "Vine", { min: 25, max: 50, unit: "%" }, "Low to Bright Indirect", { min: 60, max: 80, unit: "°F" }, { min: 40, max: 60 }, ["Yellow leaves", "Root rot", "Leggy growth"], "🌿", "Easy", W.M],
  ["monstera", "Monstera Deliciosa", "Tropical", { min: 40, max: 60, unit: "%" }, "Bright Indirect", { min: 65, max: 85, unit: "°F" }, { min: 50, max: 70 }, ["Brown tips", "No fenestration", "Overwatering"], "🌱", "Moderate", W.M],
  ["peace-lily", "Peace Lily", "Flowering", { min: 50, max: 70, unit: "%" }, "Low to Medium", { min: 65, max: 80, unit: "°F" }, { min: 50, max: 70 }, ["Drooping", "Brown tips", "No flowers"], "🪻", "Easy", W.H],
  ["fiddle-leaf", "Fiddle Leaf Fig", "Tree", { min: 40, max: 60, unit: "%" }, "Bright Indirect", { min: 60, max: 75, unit: "°F" }, { min: 50, max: 65 }, ["Leaf drop", "Brown spots", "Root rot"], "🌳", "Challenging", W.M],
  ["spider-plant", "Spider Plant", "Grass-like", { min: 30, max: 50, unit: "%" }, "Bright Indirect", { min: 55, max: 80, unit: "°F" }, { min: 40, max: 60 }, ["Brown tips", "Pale leaves", "No babies"], "🌾", "Easy", W.M],
  ["aloe-vera", "Aloe Vera", "Succulent", { min: 10, max: 30, unit: "%" }, "Bright Direct", { min: 55, max: 80, unit: "°F" }, { min: 30, max: 50 }, ["Mushy leaves", "Brown tips", "Leggy growth"], "🌵", "Easy", W.L],
  ["rubber-plant", "Rubber Plant", "Tree", { min: 40, max: 60, unit: "%" }, "Bright Indirect", { min: 60, max: 80, unit: "°F" }, { min: 40, max: 60 }, ["Leaf drop", "Leggy growth", "Pests"], "🌲", "Moderate", W.M],
  ["zz-plant", "ZZ Plant", "Tropical", { min: 20, max: 40, unit: "%" }, "Low to Bright Indirect", { min: 60, max: 75, unit: "°F" }, { min: 40, max: 50 }, ["Yellow leaves", "Root rot", "Slow growth"], "🪴", "Easy", W.L],
  ["philodendron", "Philodendron", "Vine", { min: 40, max: 60, unit: "%" }, "Medium to Bright Indirect", { min: 65, max: 80, unit: "°F" }, { min: 50, max: 70 }, ["Yellow leaves", "Leggy growth", "Root rot"], "🌿", "Easy", W.M],
  ["calathea", "Calathea", "Tropical", { min: 50, max: 70, unit: "%" }, "Medium Indirect", { min: 65, max: 80, unit: "°F" }, { min: 60, max: 80 }, ["Crispy edges", "Curling leaves", "Fading patterns"], "🍃", "Challenging", W.H],
  ["boston-fern", "Boston Fern", "Fern", { min: 50, max: 70, unit: "%" }, "Bright Indirect", { min: 60, max: 75, unit: "°F" }, { min: 60, max: 80 }, ["Brown fronds", "Leaf drop", "Dry soil"], "🌿", "Challenging", W.H],
  ["jade-plant", "Jade Plant", "Succulent", { min: 15, max: 35, unit: "%" }, "Bright Direct", { min: 55, max: 75, unit: "°F" }, { min: 30, max: 50 }, ["Soft leaves", "Leaf drop", "Leggy stems"], "🌵", "Easy", W.L],
  ["chinese-evergreen", "Chinese Evergreen", "Tropical", { min: 40, max: 60, unit: "%" }, "Low to Medium", { min: 60, max: 80, unit: "°F" }, { min: 50, max: 70 }, ["Yellow leaves", "Brown tips", "Root rot"], "🌿", "Easy", W.M],
  ["dracaena", "Dracaena", "Tree", { min: 30, max: 50, unit: "%" }, "Medium Indirect", { min: 60, max: 80, unit: "°F" }, { min: 40, max: 60 }, ["Brown tips", "Yellow leaves", "Fluoride sensitivity"], "🌴", "Easy", W.M],
  ["english-ivy", "English Ivy", "Vine", { min: 40, max: 60, unit: "%" }, "Bright Indirect", { min: 50, max: 70, unit: "°F" }, { min: 50, max: 70 }, ["Spider mites", "Leaf spots", "Leggy growth"], "🌿", "Moderate", W.M],
  ["croton", "Croton", "Tropical", { min: 40, max: 60, unit: "%" }, "Bright Direct", { min: 60, max: 80, unit: "°F" }, { min: 50, max: 70 }, ["Leaf drop", "Fading colors", "Spider mites"], "🍂", "Challenging", W.M],
  ["bird-of-paradise", "Bird of Paradise", "Tropical", { min: 40, max: 60, unit: "%" }, "Bright Direct", { min: 65, max: 85, unit: "°F" }, { min: 50, max: 70 }, ["Split leaves", "No flowers", "Brown edges"], "🌺", "Moderate", W.M],
  ["parlor-palm", "Parlor Palm", "Palm", { min: 40, max: 60, unit: "%" }, "Low to Medium", { min: 60, max: 80, unit: "°F" }, { min: 50, max: 70 }, ["Brown tips", "Spider mites", "Yellow fronds"], "🌴", "Easy", W.M],
  ["string-of-pearls", "String of Pearls", "Succulent", { min: 15, max: 30, unit: "%" }, "Bright Indirect", { min: 55, max: 80, unit: "°F" }, { min: 30, max: 50 }, ["Shriveling", "Root rot", "Mushy pearls"], "🌵", "Challenging", W.L],
  ["dieffenbachia", "Dieffenbachia", "Tropical", { min: 40, max: 60, unit: "%" }, "Medium Indirect", { min: 60, max: 80, unit: "°F" }, { min: 50, max: 70 }, ["Yellow leaves", "Leggy growth", "Brown spots"], "🌿", "Easy", W.M],
  ["majesty-palm", "Majesty Palm", "Palm", { min: 50, max: 70, unit: "%" }, "Bright Indirect", { min: 65, max: 85, unit: "°F" }, { min: 60, max: 80 }, ["Brown tips", "Spider mites", "Yellowing fronds"], "🌴", "Challenging", W.H],
  ["anthurium", "Anthurium", "Flowering", { min: 40, max: 60, unit: "%" }, "Bright Indirect", { min: 65, max: 80, unit: "°F" }, { min: 60, max: 80 }, ["No flowers", "Brown leaves", "Root rot"], "🌺", "Moderate", W.M],
  ["orchid", "Orchid", "Flowering", { min: 30, max: 50, unit: "%" }, "Bright Indirect", { min: 60, max: 80, unit: "°F" }, { min: 50, max: 70 }, ["No blooms", "Root rot", "Yellow leaves"], "🌸", "Challenging", W.M],
  ["african-violet", "African Violet", "Flowering", { min: 40, max: 60, unit: "%" }, "Medium Indirect", { min: 60, max: 80, unit: "°F" }, { min: 50, max: 70 }, ["No flowers", "Water spots", "Crown rot"], "💜", "Moderate", W.M],
  ["bromeliad", "Bromeliad", "Tropical", { min: 30, max: 50, unit: "%" }, "Bright Indirect", { min: 60, max: 80, unit: "°F" }, { min: 50, max: 70 }, ["Brown tips", "Rot in cup", "Fading color"], "🌺", "Moderate", W.M],
  ["cast-iron-plant", "Cast Iron Plant", "Tropical", { min: 30, max: 50, unit: "%" }, "Low", { min: 50, max: 80, unit: "°F" }, { min: 30, max: 60 }, ["Brown spots", "Yellow leaves", "Spider mites"], "🌿", "Easy", W.L],
  ["prayer-plant", "Prayer Plant", "Tropical", { min: 50, max: 70, unit: "%" }, "Medium Indirect", { min: 65, max: 80, unit: "°F" }, { min: 60, max: 80 }, ["Brown tips", "Curling leaves", "Fading colors"], "🍃", "Challenging", W.H],
  ["peperomia", "Peperomia", "Tropical", { min: 30, max: 50, unit: "%" }, "Medium Indirect", { min: 60, max: 80, unit: "°F" }, { min: 40, max: 60 }, ["Mushy stems", "Leaf drop", "Ring spot"], "🌿", "Easy", W.M],
  ["string-of-hearts", "String of Hearts", "Succulent", { min: 20, max: 40, unit: "%" }, "Bright Indirect", { min: 60, max: 80, unit: "°F" }, { min: 40, max: 60 }, ["Sparse growth", "Mushy leaves", "Pale color"], "💚", "Moderate", W.L],
  ["christmas-cactus", "Christmas Cactus", "Succulent", { min: 30, max: 50, unit: "%" }, "Bright Indirect", { min: 55, max: 75, unit: "°F" }, { min: 50, max: 70 }, ["No blooms", "Wilting", "Bud drop"], "🌵", "Moderate", W.M],
  ["money-tree", "Money Tree", "Tree", { min: 40, max: 60, unit: "%" }, "Bright Indirect", { min: 60, max: 80, unit: "°F" }, { min: 50, max: 70 }, ["Yellow leaves", "Leaf drop", "Root rot"], "🌳", "Easy", W.M],
  ["yucca", "Yucca", "Succulent", { min: 20, max: 40, unit: "%" }, "Bright Direct", { min: 55, max: 85, unit: "°F" }, { min: 30, max: 50 }, ["Brown tips", "Root rot", "Soft trunk"], "🌴", "Easy", W.L],
  ["schefflera", "Schefflera", "Tree", { min: 40, max: 60, unit: "%" }, "Bright Indirect", { min: 60, max: 80, unit: "°F" }, { min: 50, max: 70 }, ["Leaf drop", "Leggy growth", "Spider mites"], "🌳", "Moderate", W.M],
  ["wandering-jew", "Wandering Jew", "Vine", { min: 40, max: 60, unit: "%" }, "Bright Indirect", { min: 55, max: 80, unit: "°F" }, { min: 50, max: 70 }, ["Leggy growth", "Fading color", "Brown tips"], "💜", "Easy", W.M],
  ["ponytail-palm", "Ponytail Palm", "Succulent", { min: 15, max: 35, unit: "%" }, "Bright Direct", { min: 55, max: 80, unit: "°F" }, { min: 30, max: 50 }, ["Brown tips", "Soft trunk", "Root rot"], "🌴", "Easy", W.L],
  ["air-plant", "Air Plant", "Epiphyte", { min: 40, max: 60, unit: "%" }, "Bright Indirect", { min: 55, max: 85, unit: "°F" }, { min: 50, max: 80 }, ["Brown tips", "Rot at base", "Dehydration"], "🌱", "Moderate", W.M],
  ["lucky-bamboo", "Lucky Bamboo", "Tropical", { min: 60, max: 80, unit: "%" }, "Low to Medium", { min: 60, max: 80, unit: "°F" }, { min: 40, max: 60 }, ["Yellow stalks", "Algae growth", "Brown tips"], "🎋", "Easy", W.VH],
  ["hoya", "Hoya", "Vine", { min: 30, max: 50, unit: "%" }, "Bright Indirect", { min: 60, max: 80, unit: "°F" }, { min: 50, max: 70 }, ["No flowers", "Yellow leaves", "Root rot"], "🌸", "Moderate", W.M],
  ["ficus-benjamina", "Weeping Fig", "Tree", { min: 40, max: 60, unit: "%" }, "Bright Indirect", { min: 60, max: 80, unit: "°F" }, { min: 50, max: 70 }, ["Leaf drop", "Scale insects", "Root rot"], "🌳", "Challenging", W.M],
  ["alocasia", "Alocasia", "Tropical", { min: 50, max: 70, unit: "%" }, "Bright Indirect", { min: 65, max: 85, unit: "°F" }, { min: 60, max: 80 }, ["Yellow leaves", "Spider mites", "Dormancy"], "🌿", "Challenging", W.H],
  ["aglaonema", "Aglaonema", "Tropical", { min: 40, max: 60, unit: "%" }, "Low to Medium", { min: 60, max: 80, unit: "°F" }, { min: 50, max: 70 }, ["Yellow leaves", "Brown tips", "Leggy growth"], "🌿", "Easy", W.M],
  ["nerve-plant", "Nerve Plant", "Tropical", { min: 50, max: 70, unit: "%" }, "Medium Indirect", { min: 60, max: 80, unit: "°F" }, { min: 60, max: 80 }, ["Fainting", "Brown edges", "Leggy growth"], "🍃", "Challenging", W.H],
  ["polka-dot-plant", "Polka Dot Plant", "Tropical", { min: 40, max: 60, unit: "%" }, "Bright Indirect", { min: 60, max: 80, unit: "°F" }, { min: 50, max: 70 }, ["Leggy growth", "Fading spots", "Flower spikes"], "🌸", "Moderate", W.M],
  ["swiss-cheese-plant", "Swiss Cheese Plant", "Tropical", { min: 40, max: 60, unit: "%" }, "Bright Indirect", { min: 65, max: 85, unit: "°F" }, { min: 50, max: 70 }, ["No holes", "Yellow leaves", "Leggy growth"], "🌱", "Moderate", W.M],
  ["satin-pothos", "Satin Pothos", "Vine", { min: 30, max: 50, unit: "%" }, "Medium Indirect", { min: 60, max: 80, unit: "°F" }, { min: 50, max: 70 }, ["Curling leaves", "Brown spots", "Root rot"], "🌿", "Easy", W.M],
  ["golden-pothos", "Golden Pothos", "Vine", { min: 25, max: 50, unit: "%" }, "Low to Bright Indirect", { min: 60, max: 80, unit: "°F" }, { min: 40, max: 60 }, ["Yellow leaves", "Brown tips", "Leggy stems"], "🌿", "Easy", W.M],
  ["neon-pothos", "Neon Pothos", "Vine", { min: 25, max: 50, unit: "%" }, "Medium to Bright Indirect", { min: 60, max: 80, unit: "°F" }, { min: 40, max: 60 }, ["Fading color", "Root rot", "Leggy growth"], "💚", "Easy", W.M],
  ["marble-queen-pothos", "Marble Queen Pothos", "Vine", { min: 25, max: 50, unit: "%" }, "Bright Indirect", { min: 60, max: 80, unit: "°F" }, { min: 40, max: 60 }, ["Losing variegation", "Slow growth", "Brown spots"], "🤍", "Easy", W.M],
  ["philodendron-brasil", "Philodendron Brasil", "Vine", { min: 40, max: 60, unit: "%" }, "Medium to Bright Indirect", { min: 65, max: 80, unit: "°F" }, { min: 50, max: 70 }, ["Losing variegation", "Yellow leaves", "Leggy growth"], "🌿", "Easy", W.M],
  ["heartleaf-philodendron", "Heartleaf Philodendron", "Vine", { min: 40, max: 60, unit: "%" }, "Low to Bright Indirect", { min: 60, max: 80, unit: "°F" }, { min: 50, max: 70 }, ["Yellow leaves", "Leggy stems", "Root rot"], "💚", "Easy", W.M],
  ["philodendron-pink-princess", "Pink Princess Philodendron", "Vine", { min: 40, max: 60, unit: "%" }, "Bright Indirect", { min: 65, max: 80, unit: "°F" }, { min: 60, max: 80 }, ["Losing pink", "Root rot", "Slow growth"], "🩷", "Expert", W.M],
  ["philodendron-birkin", "Philodendron Birkin", "Tropical", { min: 40, max: 60, unit: "%" }, "Bright Indirect", { min: 65, max: 80, unit: "°F" }, { min: 50, max: 70 }, ["Reverting", "Yellow leaves", "Brown tips"], "🤍", "Moderate", W.M],
  ["calathea-orbifolia", "Calathea Orbifolia", "Tropical", { min: 50, max: 70, unit: "%" }, "Medium Indirect", { min: 65, max: 80, unit: "°F" }, { min: 60, max: 80 }, ["Brown edges", "Curling leaves", "Spider mites"], "🍃", "Expert", W.H],
  ["calathea-medallion", "Calathea Medallion", "Tropical", { min: 50, max: 70, unit: "%" }, "Medium Indirect", { min: 65, max: 80, unit: "°F" }, { min: 60, max: 80 }, ["Crispy tips", "Fading patterns", "Pests"], "🍃", "Expert", W.H],
  ["rattlesnake-plant", "Rattlesnake Plant", "Tropical", { min: 50, max: 70, unit: "%" }, "Medium Indirect", { min: 65, max: 80, unit: "°F" }, { min: 60, max: 80 }, ["Brown tips", "Curling", "Yellow leaves"], "🐍", "Challenging", W.H],
  ["stromanthe-triostar", "Stromanthe Triostar", "Tropical", { min: 50, max: 70, unit: "%" }, "Bright Indirect", { min: 65, max: 80, unit: "°F" }, { min: 60, max: 80 }, ["Brown edges", "Fading pink", "Spider mites"], "🩷", "Challenging", W.H],
  ["birds-nest-fern", "Bird's Nest Fern", "Fern", { min: 50, max: 70, unit: "%" }, "Medium Indirect", { min: 60, max: 80, unit: "°F" }, { min: 60, max: 80 }, ["Brown tips", "Pale fronds", "Crown rot"], "🌿", "Moderate", W.H],
  ["maidenhair-fern", "Maidenhair Fern", "Fern", { min: 60, max: 80, unit: "%" }, "Medium Indirect", { min: 60, max: 75, unit: "°F" }, { min: 70, max: 90 }, ["Crispy fronds", "Leaf drop", "Brown tips"], "🌿", "Expert", W.VH],
  ["staghorn-fern", "Staghorn Fern", "Fern", { min: 40, max: 60, unit: "%" }, "Bright Indirect", { min: 60, max: 80, unit: "°F" }, { min: 60, max: 80 }, ["Brown fronds", "Root rot", "Black spots"], "🦌", "Challenging", W.M],
  ["asparagus-fern", "Asparagus Fern", "Fern", { min: 40, max: 60, unit: "%" }, "Bright Indirect", { min: 55, max: 75, unit: "°F" }, { min: 50, max: 70 }, ["Yellow needles", "Dropping", "Berries"], "🌿", "Moderate", W.M],
  ["kimberly-queen-fern", "Kimberly Queen Fern", "Fern", { min: 50, max: 70, unit: "%" }, "Bright Indirect", { min: 60, max: 75, unit: "°F" }, { min: 50, max: 70 }, ["Brown tips", "Pale color", "Root bound"], "🌿", "Moderate", W.H],
  ["echeveria", "Echeveria", "Succulent", { min: 10, max: 30, unit: "%" }, "Bright Direct", { min: 55, max: 80, unit: "°F" }, { min: 30, max: 50 }, ["Etiolation", "Root rot", "Mushy leaves"], "🌵", "Easy", W.L],
  ["haworthia", "Haworthia", "Succulent", { min: 15, max: 35, unit: "%" }, "Bright Indirect", { min: 55, max: 80, unit: "°F" }, { min: 30, max: 50 }, ["Brown tips", "Root rot", "Etiolation"], "🌵", "Easy", W.L],
  ["sempervivum", "Sempervivum", "Succulent", { min: 10, max: 30, unit: "%" }, "Bright Direct", { min: 40, max: 80, unit: "°F" }, { min: 30, max: 50 }, ["Etiolation", "Root rot", "Pests"], "🌵", "Easy", W.L],
  ["burros-tail", "Burro's Tail", "Succulent", { min: 15, max: 30, unit: "%" }, "Bright Indirect", { min: 55, max: 80, unit: "°F" }, { min: 30, max: 50 }, ["Leaf drop", "Shriveling", "Root rot"], "🌵", "Moderate", W.L],
  ["kalanchoe", "Kalanchoe", "Succulent", { min: 20, max: 40, unit: "%" }, "Bright Direct", { min: 55, max: 80, unit: "°F" }, { min: 30, max: 50 }, ["No blooms", "Leggy growth", "Root rot"], "🌺", "Easy", W.L],
  ["lithops", "Lithops", "Succulent", { min: 5, max: 20, unit: "%" }, "Bright Direct", { min: 55, max: 80, unit: "°F" }, { min: 20, max: 40 }, ["Overwatering", "Splitting", "Etiolation"], "🪨", "Expert", W.L],
  ["crassula", "Crassula", "Succulent", { min: 15, max: 35, unit: "%" }, "Bright Direct", { min: 55, max: 75, unit: "°F" }, { min: 30, max: 50 }, ["Soft leaves", "Root rot", "Leggy stems"], "🌵", "Easy", W.L],
  ["sedum", "Sedum", "Succulent", { min: 15, max: 35, unit: "%" }, "Bright Direct", { min: 50, max: 80, unit: "°F" }, { min: 30, max: 50 }, ["Leggy growth", "Root rot", "Leaf drop"], "🌵", "Easy", W.L],
  ["gasteria", "Gasteria", "Succulent", { min: 15, max: 35, unit: "%" }, "Low to Bright Indirect", { min: 55, max: 80, unit: "°F" }, { min: 30, max: 50 }, ["Brown tips", "Root rot", "Soft leaves"], "🌵", "Easy", W.L],
  ["string-of-bananas", "String of Bananas", "Succulent", { min: 15, max: 30, unit: "%" }, "Bright Indirect", { min: 55, max: 80, unit: "°F" }, { min: 30, max: 50 }, ["Shriveling", "Root rot", "Sparse growth"], "🍌", "Moderate", W.L],
  ["string-of-dolphins", "String of Dolphins", "Succulent", { min: 15, max: 30, unit: "%" }, "Bright Indirect", { min: 55, max: 75, unit: "°F" }, { min: 30, max: 50 }, ["Flat dolphins", "Root rot", "Leggy growth"], "🐬", "Challenging", W.L],
  ["elephant-ear", "Elephant Ear", "Tropical", { min: 50, max: 70, unit: "%" }, "Bright Indirect", { min: 65, max: 85, unit: "°F" }, { min: 60, max: 80 }, ["Yellow leaves", "Dormancy", "Spider mites"], "🐘", "Moderate", W.H],
  ["colocasia", "Colocasia", "Tropical", { min: 60, max: 80, unit: "%" }, "Bright Indirect", { min: 65, max: 85, unit: "°F" }, { min: 60, max: 80 }, ["Yellow leaves", "Root rot", "Pests"], "🌿", "Challenging", W.VH],
  ["caladium", "Caladium", "Tropical", { min: 50, max: 70, unit: "%" }, "Medium Indirect", { min: 65, max: 85, unit: "°F" }, { min: 60, max: 80 }, ["Dormancy", "Fading colors", "Brown edges"], "🩷", "Challenging", W.H],
  ["begonia-rex", "Rex Begonia", "Tropical", { min: 40, max: 60, unit: "%" }, "Bright Indirect", { min: 60, max: 75, unit: "°F" }, { min: 50, max: 70 }, ["Powdery mildew", "Leggy growth", "Brown edges"], "🌺", "Challenging", W.M],
  ["begonia-maculata", "Polka Dot Begonia", "Tropical", { min: 40, max: 60, unit: "%" }, "Bright Indirect", { min: 60, max: 80, unit: "°F" }, { min: 50, max: 70 }, ["Leaf drop", "Powdery mildew", "Leggy stems"], "⚪", "Challenging", W.M],
  ["angel-wing-begonia", "Angel Wing Begonia", "Flowering", { min: 40, max: 60, unit: "%" }, "Bright Indirect", { min: 60, max: 75, unit: "°F" }, { min: 50, max: 70 }, ["No flowers", "Leggy growth", "Powdery mildew"], "👼", "Moderate", W.M],
  ["african-mask", "African Mask Plant", "Tropical", { min: 50, max: 70, unit: "%" }, "Bright Indirect", { min: 65, max: 80, unit: "°F" }, { min: 60, max: 80 }, ["Yellow leaves", "Dormancy", "Spider mites"], "🎭", "Challenging", W.H],
  ["areca-palm", "Areca Palm", "Palm", { min: 40, max: 60, unit: "%" }, "Bright Indirect", { min: 65, max: 85, unit: "°F" }, { min: 50, max: 70 }, ["Brown tips", "Yellow fronds", "Spider mites"], "🌴", "Moderate", W.M],
  ["kentia-palm", "Kentia Palm", "Palm", { min: 40, max: 60, unit: "%" }, "Low to Bright Indirect", { min: 55, max: 80, unit: "°F" }, { min: 40, max: 60 }, ["Brown tips", "Scale insects", "Yellow fronds"], "🌴", "Easy", W.M],
  ["fan-palm", "Fan Palm", "Palm", { min: 40, max: 60, unit: "%" }, "Bright Indirect", { min: 60, max: 80, unit: "°F" }, { min: 50, max: 70 }, ["Brown tips", "Spider mites", "Yellowing"], "🌴", "Moderate", W.M],
  ["sago-palm", "Sago Palm", "Cycad", { min: 30, max: 50, unit: "%" }, "Bright Indirect", { min: 55, max: 80, unit: "°F" }, { min: 40, max: 60 }, ["Yellow fronds", "Scale insects", "Root rot"], "🌴", "Moderate", W.M],
  ["banana-plant", "Banana Plant", "Tropical", { min: 50, max: 70, unit: "%" }, "Bright Direct", { min: 65, max: 85, unit: "°F" }, { min: 60, max: 80 }, ["Brown edges", "No fruit", "Yellow leaves"], "🍌", "Challenging", W.H],
  ["birds-nest-sansevieria", "Bird's Nest Sansevieria", "Succulent", { min: 20, max: 40, unit: "%" }, "Low to Bright Indirect", { min: 55, max: 85, unit: "°F" }, { min: 30, max: 50 }, ["Root rot", "Soft leaves", "Cold damage"], "🪴", "Easy", W.L],
  ["whale-fin-sansevieria", "Whale Fin Sansevieria", "Succulent", { min: 15, max: 35, unit: "%" }, "Low to Bright Indirect", { min: 55, max: 85, unit: "°F" }, { min: 30, max: 50 }, ["Overwatering", "Root rot", "Slow growth"], "🐋", "Easy", W.L],
  ["cylindrical-sansevieria", "Cylindrical Snake Plant", "Succulent", { min: 20, max: 40, unit: "%" }, "Low to Bright Indirect", { min: 55, max: 85, unit: "°F" }, { min: 30, max: 50 }, ["Root rot", "Soft tips", "Slow growth"], "🪴", "Easy", W.L],
  ["corn-plant", "Corn Plant", "Tree", { min: 40, max: 60, unit: "%" }, "Low to Medium", { min: 60, max: 80, unit: "°F" }, { min: 40, max: 60 }, ["Brown tips", "Yellow leaves", "Fluoride toxicity"], "🌽", "Easy", W.M],
  ["dracaena-marginata", "Dragon Tree", "Tree", { min: 30, max: 50, unit: "%" }, "Bright Indirect", { min: 60, max: 80, unit: "°F" }, { min: 40, max: 60 }, ["Brown tips", "Leaf drop", "Leggy growth"], "🐉", "Easy", W.M],
  ["dracaena-lemon-lime", "Lemon Lime Dracaena", "Tree", { min: 35, max: 55, unit: "%" }, "Medium to Bright Indirect", { min: 60, max: 80, unit: "°F" }, { min: 40, max: 60 }, ["Brown tips", "Fading color", "Yellow leaves"], "🍋", "Easy", W.M],
  ["ti-plant", "Ti Plant", "Tropical", { min: 40, max: 60, unit: "%" }, "Bright Indirect", { min: 60, max: 85, unit: "°F" }, { min: 50, max: 70 }, ["Brown tips", "Fading color", "Spider mites"], "🌺", "Moderate", W.M],
  ["norfolk-pine", "Norfolk Island Pine", "Tree", { min: 40, max: 60, unit: "%" }, "Bright Indirect", { min: 55, max: 70, unit: "°F" }, { min: 50, max: 70 }, ["Brown needles", "Branch drop", "Dry air damage"], "🎄", "Challenging", W.M],
  ["umbrella-tree", "Umbrella Tree", "Tree", { min: 40, max: 60, unit: "%" }, "Bright Indirect", { min: 60, max: 80, unit: "°F" }, { min: 50, max: 70 }, ["Leaf drop", "Leggy growth", "Spider mites"], "☂️", "Moderate", W.M],
  ["coffee-plant", "Coffee Plant", "Tree", { min: 40, max: 60, unit: "%" }, "Bright Indirect", { min: 60, max: 75, unit: "°F" }, { min: 50, max: 70 }, ["Brown leaves", "No berries", "Leaf drop"], "☕", "Moderate", W.M],
  ["citrus-tree", "Citrus Tree", "Tree", { min: 40, max: 60, unit: "%" }, "Bright Direct", { min: 55, max: 85, unit: "°F" }, { min: 50, max: 70 }, ["Yellow leaves", "No fruit", "Leaf drop"], "🍊", "Challenging", W.M],
  ["olive-tree", "Olive Tree", "Tree", { min: 30, max: 50, unit: "%" }, "Bright Direct", { min: 40, max: 80, unit: "°F" }, { min: 30, max: 50 }, ["Yellow leaves", "Leaf drop", "No olives"], "🫒", "Moderate", W.L],
]

export const plants: Plant[] = data.map(([id, name, type, moisture, light, temperature, humidity, issues, image, difficulty, watering]) => ({
  id, name, type, moisture, light, temperature, humidity, issues, image, difficulty, watering
}))

export function getPlantById(id: string): Plant | undefined {
  return plants.find(p => p.id === id)
}

export function searchPlants(query: string): Plant[] {
  const q = query.toLowerCase()
  return plants.filter(p => p.name.toLowerCase().includes(q) || p.type.toLowerCase().includes(q))
}

export function getPlantsByType(type: string): Plant[] {
  return plants.filter(p => p.type.toLowerCase() === type.toLowerCase())
}

export function getAllTypes(): string[] {
  return [...new Set(plants.map(p => p.type))].sort()
}

export function getPlantsByDifficulty(difficulty: DifficultyLevel): Plant[] {
  return plants.filter(p => p.difficulty === difficulty)
}
