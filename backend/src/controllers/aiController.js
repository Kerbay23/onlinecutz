import { haircutAdvisor, recommendBarber } from '../services/aiService.js';

export async function getBarberRecommendation(req, res) {
  const { serviceId, preferences } = req.body;
  const recommendation = await recommendBarber({ serviceId, preferences });
  res.json({ recommendation });
}

export async function getHaircutAdvice(req, res) {
  const { prompt } = req.body;
  const advice = await haircutAdvisor({ prompt });
  res.json({ advice });
}

