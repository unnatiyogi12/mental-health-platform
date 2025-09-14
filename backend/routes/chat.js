import express from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
dotenv.config();
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const router = express.Router();

// POST /api/chat
router.post("/", async (req, res) => {
  try {
    const { message, mood } = req.body;

    // Gemini model load
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // Prompt design
    const prompt = `The user is feeling ${mood}. They said: "${message}". 
    Reply in a supportive, friendly way, like a chatbot counselor.`;

    const result = await model.generateContent(prompt);
    const reply = result.response.text();

    res.json({ reply });
  } catch (err) {
    console.error("Gemini API Error:", err);
    res.status(500).json({ reply: "⚠️ Sorry, I couldn't respond right now." });
  }
});

export default router;
