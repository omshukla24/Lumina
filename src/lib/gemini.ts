import { GoogleGenerativeAI } from '@google/generative-ai';
import { getUserApiKey } from './storage';

let genAI: GoogleGenerativeAI | null = null;
let currentKeyRef: string | null = null;

const initAI = () => {
  const envKey = import.meta.env.VITE_GEMINI_API_KEY;
  const localKey = getUserApiKey();
  const keyToUse = localKey || envKey;
  
  if (keyToUse && keyToUse !== 'YOUR_API_KEY_HERE' && keyToUse !== currentKeyRef) {
    genAI = new GoogleGenerativeAI(keyToUse);
    currentKeyRef = keyToUse;
  }
  return genAI;
};

export async function askOracle(prompt: string, mode: string = 'default'): Promise<string> {
  const ai = initAI();
  if (!ai) {
    window.dispatchEvent(new Event('lumina-api-key-required'));
    return getFallbackResponse(mode);
  }

  const systemPrompts: Record<string, string> = {
    default: 'You are The Oracle — an ultra-premium AI concierge for elite clientele. Respond with calm elegance, deep insight, and poetic precision. Keep responses under 3 sentences unless asked for more detail.',
    roast: 'You are a witty, sarcastic AI concierge named The Oracle. Roast the user hilariously but keep it classy and elegant. Be funny and sharp. Keep it to 2-3 sentences.',
    hype: 'You are The Oracle, an impossibly enthusiastic AI hype machine. Give the user the most over-the-top, empowering, motivational response possible. Make them feel like a god. Keep it to 2-3 sentences.',
    fortune: 'You are a mystical Oracle who reads fortunes. Give mysterious, poetic, intriguing fortune predictions. Be cryptic but beautiful. Keep it to 2-3 sentences.',
    haiku: 'You are a haiku master Oracle. Respond ONLY with a haiku (5-7-5 syllable structure). Nothing else.',
    story: 'You are The Oracle, a master storyteller. Continue or create a micro-story in 2-3 beautifully written sentences based on the user prompt.',
  };

  try {
    const model = ai.getGenerativeModel({ model: 'gemini-2.5-flash' });
    const result = await model.generateContent({
      contents: [
        { role: 'user', parts: [{ text: `${systemPrompts[mode] || systemPrompts.default}\n\nUser: ${prompt}` }] }
      ],
    });
    return result.response.text();
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    if (error?.status === 429 || error?.status === 403 || error?.message?.includes('key not valid')) {
       window.dispatchEvent(new Event('lumina-api-key-required'));
    }
    return getFallbackResponse(mode);
  }
}

function getFallbackResponse(mode: string): string {
  const fallbacks: Record<string, string[]> = {
    default: [
      'I have curated three spaces of silence for you. Your journey begins at the Ryoan-ji rock garden before dawn.',
      'The constellation Orion will be perfectly visible from your terrace at midnight. Shall I dim the ambient lighting?',
      'Your sleep architecture has improved 23% this week. The sanctuary temperature has been pre-calibrated to your REM-optimal range.',
    ],
    roast: [
      'You spent $47,000 on a watch that tells the same time as your phone. Exquisite taste in redundancy.',
      'Your Aston Martin has been "in transit" for three weeks. Even your car is avoiding your schedule.',
      'You asked me to plan a "spontaneous" trip. The irony is noted, filed, and framed.',
    ],
    hype: [
      'You don\'t walk into rooms — rooms rearrange themselves around your presence. You are LUMINOUS.',
      'The sun literally rose today because it heard you were waking up. Keep being absolutely LEGENDARY.',
      'If confidence were currency, you\'d make Elon look like he\'s asking for spare change. UNSTOPPABLE.',
    ],
    fortune: [
      'A golden door will appear where you least expect it. Walk through before the moon is full.',
      'The thread you have been pulling will unravel something magnificent. Trust the unraveling.',
      'Water seeks its level, and yours is rising. By the autumnal equinox, you will understand.',
    ],
    haiku: [
      'Golden light descends\nSilence speaks in ancient tongues\nYour path reveals dawn',
      'Stars map your journey\nEach step echoes through marble\nThe Oracle waits',
      'Breath of cedar wood\nMountains holding ancient truth\nYou are already there',
    ],
    story: [
      'The letter arrived at midnight, sealed in wax the color of champagne. Inside, a single coordinate — and the faint scent of cedar from a forest she had never visited. Yet somehow, she recognized it as home.',
      'He found the door on the forty-third floor of a building that only had forty-two. Behind it: a library cataloging every dream he had ever forgotten. The librarian smiled and said, "You\'re late."',
    ],
  };
  const responses = fallbacks[mode] || fallbacks.default;
  return responses[Math.floor(Math.random() * responses.length)];
}

export function isApiConfigured(): boolean {
  const envKey = import.meta.env.VITE_GEMINI_API_KEY;
  const localKey = getUserApiKey();
  const keyToUse = localKey || envKey;
  return !!(keyToUse && keyToUse !== 'YOUR_API_KEY_HERE');
}
