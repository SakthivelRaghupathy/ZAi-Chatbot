import { generateGeminiResponse } from "../services/gemini.service.js";

export const chatController = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const reply = await generateGeminiResponse(message);

    res.status(200).json({
      reply,
    });
  } catch (error) {
    console.error("Chat Controller Error:", error);
    res.status(500).json({
      error: "Gemini API failed",
    });
  }
};
