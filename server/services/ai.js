import OpenAI from "openai";

// ✅ create OpenAI safely AFTER env loads
export function getOpenAI() {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is missing. Check your .env file.");
  }

  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });
}

// ✅ THIS is analyzeText
export async function analyzeText(text) {
  const openai = getOpenAI();

  const prompt = `
You are an Ad Standards Council (Philippines) compliance checker.

Check for:
- misleading claims
- exaggerated claims
- health claims
- offensive/sexual content
- violence
- discrimination

Return STRICT JSON:
{
  "issues": [],
  "risk_level": "low | medium | high"
}

Ad:
${text}
`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
  });

  return JSON.parse(response.choices[0].message.content);
}   