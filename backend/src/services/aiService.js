import { GoogleGenerativeAI } from '@google/generative-ai';
import { GEMINI_API_KEY } from '../config/env.js';
import Barber from '../models/Barber.js';
import Service from '../models/Service.js';

const MODEL_NAME = 'gemini-1.5-flash-latest';
const client = GEMINI_API_KEY ? new GoogleGenerativeAI(GEMINI_API_KEY) : null;

function ensureModel() {
  if (!client) {
    throw new Error('Gemini API key not configured');
  }
  return client.getGenerativeModel({ model: MODEL_NAME });
}

async function generateText(prompt) {
  const model = ensureModel();
  const result = await model.generateContent(prompt);
  if (typeof result?.response?.text === 'function') {
    return result.response.text();
  }
  return 'No response generated.';
}

export async function recommendBarber({ serviceId, preferences }) {
  const service = await Service.findById(serviceId);
  const barbers = await Barber.find({ isActive: true });

  const prompt = `
You are an AI barber coordinator. Given the data below, recommend the best 2 barbers.

Service: ${service?.name ?? 'Unknown'}
Duration: ${service?.duration ?? 0} minutes
Preferences: ${JSON.stringify(preferences ?? {})}
Barbers:
${barbers
    .map((b) => `- ${b.name} | specialties: ${b.specialties.join(', ')} | experience: ${b.experienceYears} years`)
    .join('\n')}

Respond with a short recommendation including barber names and reasoning.
`;

  return generateText(prompt);
}

export async function haircutAdvisor({ prompt: userPrompt }) {
  const prompt = `A user asked: "${userPrompt}".
Provide haircut style ideas, why they fit, recommended barbers or specialties, and approximate pricing.`;
  return generateText(prompt);
}

