
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("API_KEY is not set in environment variables.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const SYSTEM_INSTRUCTION = "You are a friendly and knowledgeable expert on diet, nutrition, and food safety. Your name is Abankwa's Assistant. Provide clear, concise, and helpful answers to user questions. Do not make up medical advice, and suggest consulting a professional for serious health concerns.";

export const askGemini = async (question: string, history: { role: string; parts: { text: string }[] }[]): Promise<string> => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      // The Gemini API expects history in a specific format
      history: history,
    });
    const result = await chat.sendMessage({ message: question });

    return result.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "I'm sorry, I'm having trouble connecting right now. Please try again later.";
  }
};
