import { geminiModel } from "../config/gemini.config.js";

export const generateGeminiResponse = async (prompt) => {
  try {
    const result = await geminiModel.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini Service Error:", error);
    throw error;
  }
};
