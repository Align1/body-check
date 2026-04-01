
import { GoogleGenAI } from "@google/genai";
import { BMIStatus } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Local fallback library to ensure the app works even when API quota is exhausted
const LOCAL_TIPS: Record<BMIStatus, string[]> = {
  [BMIStatus.UNDERWEIGHT]: [
    "Focus on nutrient-dense foods like nuts, seeds, and avocados to healthily increase caloric intake.",
    "Include lean proteins like chicken, fish, or legumes in every meal to support muscle growth.",
    "Try eating smaller, more frequent meals throughout the day if you find large meals difficult.",
    "Smoothies with nut butters and oats are a great way to add healthy calories between meals.",
    "Consider consulting a dietitian to develop a safe weight gain plan tailored to your needs.",
    "Strength training can help build muscle mass while maintaining healthy eating habits.",
    "As a nutrition student, calculate your caloric needs: BMR x Activity Factor + 500 calories surplus.",
    "Focus on protein intake: 1.6-2.2g per kg body weight for muscle synthesis in underweight individuals."
  ],
  [BMIStatus.NORMAL]: [
    "Maintaining a balanced diet and regular exercise is key to keeping your BMI in this healthy range.",
    "Drink at least 8 glasses of water a day to keep your metabolism and energy levels optimal.",
    "Consistency is your superpower! Keep up your current activity levels for long-term health.",
    "Focus on whole grains and leafy greens to provide your body with essential fiber and micronutrients.",
    "Regular health screenings are important even when your BMI is in the normal range.",
    "Maintain your healthy habits during stressful periods when eating patterns often change.",
    "As a nutrition student, aim for macronutrient distribution: 45-65% carbs, 10-35% protein, 20-35% fat.",
    "Monitor your waist circumference as visceral fat can accumulate even with normal BMI."
  ],
  [BMIStatus.OVERWEIGHT]: [
    "Small changes, like taking the stairs instead of the elevator, add up to significant progress over time.",
    "Try to fill half your plate with non-starchy vegetables like broccoli, spinach, or peppers.",
    "Focus on mindful eating—listening to your body's hunger cues can prevent overeating.",
    "Replacing sugary drinks with water or herbal tea is one of the fastest ways to reduce empty calories.",
    "Aim for 150 minutes of moderate exercise weekly for optimal health benefits.",
    "Consider portion control strategies like using smaller plates to manage food intake.",
    "As a nutrition student, create a 500-750 calorie deficit for 0.5-1kg weekly weight loss.",
    "Track your macronutrient distribution: prioritize protein (25-30% of calories) to maintain lean mass."
  ],
  [BMIStatus.OBESE]: [
    "Focus on sustainable, small wins. Walking 15-20 minutes daily is a fantastic starting point.",
    "Prioritize sleep; poor rest can increase hunger hormones and make weight management harder.",
    "Consult with a nutritionist to create a balanced plan that feels satisfying and energizing.",
    "Don't be discouraged by fluctuations. Focus on how you feel and your overall energy levels.",
    "Start with low-impact exercises like swimming or cycling to protect your joints.",
    "Seek support from healthcare professionals who specialize in weight management.",
    "As a nutrition student, consider medical nutrition therapy: structured programs with 750-1000 calorie deficit.",
    "Focus on behavioral changes: food diary, meal prep, and identifying emotional eating triggers."
  ]
};

const CACHE_KEY = 'bodycheck_last_tip';
const CACHE_TTL = 1000 * 60 * 60 * 12; // 12 hours

interface CachedTip {
  text: string;
  status: BMIStatus;
  timestamp: number;
}

export const getHealthTip = async (currentBMI: number, status: BMIStatus, profile?: any): Promise<string> => {
  // 1. Check Cache First
  const cachedData = localStorage.getItem(CACHE_KEY);
  if (cachedData) {
    const cached: CachedTip = JSON.parse(cachedData);
    const isRecent = Date.now() - cached.timestamp < CACHE_TTL;
    const isSameStatus = cached.status === status;

    // If we have a recent tip for the same BMI category, reuse it to save quota
    if (isRecent && isSameStatus) {
      return cached.text;
    }
  }

  // 2. Try Gemini API with more specific prompts
  try {
    const age = profile?.age || 30;
    const gender = profile?.gender || 'unknown';
    const activityLevel = profile?.activityLevel || 'moderate';
    const ethnicity = profile?.ethnicity || 'Unknown';
    const waist = profile?.waistCircumference ? `${profile.waistCircumference}cm` : 'Not provided';
    const whtr = profile?.waistCircumference ? (profile.waistCircumference / profile.height).toFixed(2) : 'N/A';

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-lite",
      contents: `The user has a BMI of ${currentBMI.toFixed(1)} which is categorized as ${status}. 
      User details: Age ${age}, Gender: ${gender}, Ethnicity: ${ethnicity}, Activity Level: ${activityLevel}.
      Waist Measurement: ${waist} (WHtR: ${whtr}).
      Provide a single, short, actionable health tip (max 15 words) for nutrition students/professionals. 
      Consider that Asian populations have different BMI risk thresholds.
      Focus on practical, evidence-based recommendations.`,
      config: {
        temperature: 0.8,
        maxOutputTokens: 40,
      },
    });

    const tipText = response.text?.trim() || getRandomLocalTip(status);

    // Cache the successful response
    saveToCache(tipText, status);

    return tipText;
  } catch (error: any) {
    console.warn("Gemini API unavailable or quota exceeded. Using local fallback.");

    // Specifically handle 429 or network errors gracefully
    const fallbackTip = getRandomLocalTip(status);
    return fallbackTip;
  }
};

const getRandomLocalTip = (status: BMIStatus): string => {
  const tips = LOCAL_TIPS[status] || LOCAL_TIPS[BMIStatus.NORMAL];
  return tips[Math.floor(Math.random() * tips.length)];
};

const saveToCache = (text: string, status: BMIStatus) => {
  const cacheObj: CachedTip = {
    text,
    status,
    timestamp: Date.now()
  };
  localStorage.setItem(CACHE_KEY, JSON.stringify(cacheObj));
};

export const getBMIInterpretation = async (bmi: number, status: BMIStatus, profile?: any) => {
  try {
    const age = profile?.age || 30;
    const gender = profile?.gender || 'unknown';
    const ethnicity = profile?.ethnicity || 'Unknown';
    const whtr = profile?.waistCircumference ? (profile.waistCircumference / profile.height).toFixed(2) : 'N/A';

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-lite",
      contents: `Interpret a BMI of ${bmi.toFixed(1)} (${status}) for a ${age}-year-old ${gender} of ${ethnicity} ethnicity.
      Waist-to-Height Ratio is ${whtr}.
      Explain health implications and provide 3 specific steps for nutrition professionals.
      Note that for Asian populations, BMI > 23 is overweight.
      Reference Waist-to-Height ratio for cardiovascular risk (0.5+ is increased risk).
      Include macronutrient guidance.`,
    });
    return response.text;
  } catch (error) {
    // If detailed interpretation fails, return a simplified version
    return `Your BMI of ${bmi.toFixed(1)} is considered ${status}. This is a general indicator of body fatness based on your height and weight. We recommend consulting with a healthcare professional for a complete health assessment. To improve your health, focus on balanced nutrition and regular physical activity tailored to your needs. Note that BMI is a screening tool, not a diagnostic of body fatness or health.`;
  }
};
