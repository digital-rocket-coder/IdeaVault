import { GoogleGenAI, Type } from "@google/genai";
import { IdeaCategory, AIAnalysisResult } from '../types';

const apiKey = process.env.API_KEY || '';

// Initialize outside to avoid re-creation, but handle missing key gracefully
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const analyzeIdeaWithGemini = async (description: string): Promise<AIAnalysisResult | null> => {
  if (!ai) {
    console.warn("API Key is missing. AI features disabled.");
    return null;
  }

  try {
    const prompt = `
      Ты эксперт по развитию цифровых банковских продуктов (Fintech Product Manager).
      Проанализируй следующую идею пользователя и верни структурированный JSON ответ.
      
      Текст идеи: "${description}"

      Требования:
      1. Предложи короткий, емкий заголовок (titleSuggestion).
      2. Определи категорию из списка (category): 'Мобильное приложение', 'Интернет-банк', 'Экосистема', 'Безопасность', 'Внутренние процессы', 'Другое'.
      3. Оцени потенциальный бизнес-эффект (impactScore) от 1 до 100.
      4. Сделай краткое саммари (summary) на 1 предложение.
      5. Дай конструктивный, короткий совет по улучшению идеи (constructiveFeedback).
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            titleSuggestion: { type: Type.STRING },
            category: { type: Type.STRING, enum: Object.values(IdeaCategory) },
            impactScore: { type: Type.INTEGER },
            summary: { type: Type.STRING },
            constructiveFeedback: { type: Type.STRING }
          },
          required: ["titleSuggestion", "category", "impactScore", "summary", "constructiveFeedback"]
        }
      }
    });

    if (response.text) {
      const result = JSON.parse(response.text) as AIAnalysisResult;
      return result;
    }
    return null;

  } catch (error) {
    console.error("Error analyzing idea with Gemini:", error);
    return null;
  }
};