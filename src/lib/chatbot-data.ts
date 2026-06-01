export type ChatMessage = {
  id: string
  role: 'user' | 'assistant'
  content: string
}

export const QUICK_PROMPTS = [
  'Membership plans',
  'Gym timings',
  'Personal training',
  'Diet guidance',
  'Contact info',
  'Workout tips',
] as const

const responses: Record<string, string> = {
  membership:
    '**Membership Plans at FITGENIX:**\n\n• **Basic** — ₹999/month: Gym access, locker, free assessment\n• **Pro** — ₹1,999/month: Everything in Basic + personal trainer, diet plan, progress tracking\n• **Elite** — ₹3,499/month: Everything in Pro + premium equipment, advanced nutrition, priority support\n\nVisit our Plans section or tap "Join Now" to get started!',
  plans:
    '**Membership Plans at FITGENIX:**\n\n• **Basic** — ₹999/month: Gym access, locker, free assessment\n• **Pro** — ₹1,999/month: Everything in Basic + personal trainer, diet plan, progress tracking\n• **Elite** — ₹3,499/month: Everything in Pro + premium equipment, advanced nutrition, priority support\n\nVisit our Plans section or tap "Join Now" to get started!',
  timing:
    '**Gym Timings:**\nMon–Saturday: 5:00 AM – 11:00 PM\nSunday: 6:00 AM – 9:00 PM\n\nWe recommend off-peak hours (10 AM–4 PM) for a quieter workout experience.',
  timings:
    '**Gym Timings:**\nMon–Saturday: 5:00 AM – 11:00 PM\nSunday: 6:00 AM – 9:00 PM\n\nWe recommend off-peak hours (10 AM–4 PM) for a quieter workout experience.',
  hour:
    '**Gym Timings:**\nMon–Saturday: 5:00 AM – 11:00 PM\nSunday: 6:00 AM – 9:00 PM\n\nWe recommend off-peak hours (10 AM–4 PM) for a quieter workout experience.',
  personal:
    '**Personal Training at FITGENIX:**\n\nOur certified trainers offer 1-on-1 sessions tailored to your goals — fat loss, muscle gain, strength, or athletic performance.\n\nIncluded in **Pro** and **Elite** plans. Standalone PT packages also available. Book a free trial to meet your trainer!',
  trainer:
    '**Personal Training at FITGENIX:**\n\nOur certified trainers offer 1-on-1 sessions tailored to your goals — fat loss, muscle gain, strength, or athletic performance.\n\nIncluded in **Pro** and **Elite** plans. Standalone PT packages also available. Book a free trial to meet your trainer!',
  training:
    '**Personal Training at FITGENIX:**\n\nOur certified trainers offer 1-on-1 sessions tailored to your goals — fat loss, muscle gain, strength, or athletic performance.\n\nIncluded in **Pro** and **Elite** plans. Standalone PT packages also available. Book a free trial to meet your trainer!',
  diet:
    '**Diet & Nutrition Guidance:**\n\nOur nutrition experts create customized meal plans aligned with your training — whether cutting, bulking, or maintenance.\n\n• Pro Plan: Standard diet plan\n• Elite Plan: Advanced nutrition support with macro tracking\n\nBook a free assessment to discuss your goals!',
  nutrition:
    '**Diet & Nutrition Guidance:**\n\nOur nutrition experts create customized meal plans aligned with your training — whether cutting, bulking, or maintenance.\n\n• Pro Plan: Standard diet plan\n• Elite Plan: Advanced nutrition support with macro tracking\n\nBook a free assessment to discuss your goals!',
  contact:
    '**Contact FITGENIX:**\n\n📞 +91 98765 43210\n📧 contact@fitgenix.com\n📍 FITGENIX Gym, Vile Parle East, Mumbai, Maharashtra, India\n\nOr scroll to our Contact section to send a message!',
  phone:
    '**Contact FITGENIX:**\n\n📞 +91 98765 43210\n📧 contact@fitgenix.com\n📍 FITGENIX Gym, Vile Parle East, Mumbai, Maharashtra, India\n\nOr scroll to our Contact section to send a message!',
  email:
    '**Contact FITGENIX:**\n\n📞 +91 98765 43210\n📧 contact@fitgenix.com\n📍 FITGENIX Gym, Vile Parle East, Mumbai, Maharashtra, India\n\nOr scroll to our Contact section to send a message!',
  address:
    '**Contact FITGENIX:**\n\n📞 +91 98765 43210\n📧 contact@fitgenix.com\n📍 FITGENIX Gym, Vile Parle East, Mumbai, Maharashtra, India\n\nOr scroll to our Contact section to send a message!',
  workout:
    '**Workout Recommendations:**\n\n• **Beginners:** Full-body 3x/week + cardio 2x\n• **Fat Loss:** HIIT + strength circuits + calorie deficit diet\n• **Muscle Gain:** Push/Pull/Legs split + progressive overload\n• **Strength:** Compound lifts (squat, deadlift, bench) 4x/week\n\nBook a free assessment — our trainers will design your perfect program!',
  exercise:
    '**Workout Recommendations:**\n\n• **Beginners:** Full-body 3x/week + cardio 2x\n• **Fat Loss:** HIIT + strength circuits + calorie deficit diet\n• **Muscle Gain:** Push/Pull/Legs split + progressive overload\n• **Strength:** Compound lifts (squat, deadlift, bench) 4x/week\n\nBook a free assessment — our trainers will design your perfect program!',
  hello:
    "Welcome to **FITGENIX**! 💪 I'm your AI fitness assistant. Ask me about membership plans, gym timings, personal training, diet guidance, contact info, or workout recommendations.",
  hi:
    "Welcome to **FITGENIX**! 💪 I'm your AI fitness assistant. Ask me about membership plans, gym timings, personal training, diet guidance, contact info, or workout recommendations.",
  help:
    'I can help you with:\n• Membership plans & pricing\n• Gym timings\n• Personal training details\n• Diet & nutrition guidance\n• Contact information\n• Workout recommendations\n\nTry one of the quick prompts below!',
}

export function getBotResponse(input: string): string {
  const lower = input.toLowerCase().trim()

  for (const [key, response] of Object.entries(responses)) {
    if (lower.includes(key)) return response
  }

  return "Thanks for reaching out! I can help with **membership plans**, **gym timings**, **personal training**, **diet guidance**, **contact info**, and **workout tips**. Try asking about one of these, or use the quick prompts below."
}

export const WELCOME_MESSAGE =
  "Hey champion! 👋 I'm **FITGENIX AI** — your 24/7 fitness assistant. How can I fuel your transformation today?"
