import "dotenv/config"; // Load env vars first
import express from "express";
import cors from "cors";
import { geminiModel } from "./config/gemini.config.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Allows frontend to connect
app.use(express.json()); // Allows parsing JSON data

// Chat Endpoint
app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    // Generate content using Gemini
    const result = await geminiModel.generateContent(message);
    const response = await result.response;
    const text = response.text();

    res.json({ response: text });
  } catch (error) {
    console.error("Error generating response:", error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});