export const wellnessPrompts = [
  { mood: "stressed", prompt: "Take a deep breath. Like your plants, you need moments of stillness to grow. What's one small thing you can let go of today?", affirmation: "You are resilient, just like the roots that push through stone." },
  { mood: "anxious", prompt: "Ground yourself like a plant grounds in soil. Feel your feet on the floor. Name 3 things you can see right now.", affirmation: "Every storm passes. Your roots are stronger than you know." },
  { mood: "sad", prompt: "Even the hardiest plants have seasons of rest. It's okay to not bloom every day. What brought you a small moment of peace recently?", affirmation: "You deserve gentle care, just like every living thing." },
  { mood: "calm", prompt: "In this peaceful moment, what are you grateful for? Let that feeling spread like sunlight through leaves.", affirmation: "You are exactly where you need to be right now." },
  { mood: "happy", prompt: "Your joy is like sunshine for those around you! What's helping you thrive today?", affirmation: "Your growth inspires others to bloom too." },
]

export function getPromptByMood(mood: string) {
  return wellnessPrompts.find(p => p.mood === mood) || wellnessPrompts[3]
}
