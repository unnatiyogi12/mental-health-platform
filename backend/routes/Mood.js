import express from "express";
import jwt from "jsonwebtoken";
import fetch from "node-fetch";
import Mood from "../models/Mood.js";

const router = express.Router();

// ✅ Middleware: JWT verify
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token, auth denied" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid token" });
  }
};

// ✅ Mood Save
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { mood, note } = req.body;
    const newMood = new Mood({ mood, note, user: req.user.id });
    await newMood.save();
    res.status(201).json(newMood);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ✅ Get Moods
router.get("/", authMiddleware, async (req, res) => {
  try {
    const moods = await Mood.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(moods);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// ✅ Combined Recommendations (songs + quote)
router.get("/recommendations/:mood", async (req, res) => {
  try {
    const { mood } = req.params;

    // 🎶 Randomize pageToken
    const pageTokens = ["", "CAUQAA", "CAoQAA", "CBQQAA", "CCYQAA"]; 
    const randomPage = pageTokens[Math.floor(Math.random() * pageTokens.length)];

    const ytRes = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=5&q=${encodeURIComponent(
        mood
      )}+music&order=viewCount&key=${process.env.YOUTUBE_API_KEY}&pageToken=${randomPage}`
    );

    const ytData = await ytRes.json();
    let songs = ytData.items || [];

    if (!songs.length) {
      songs = [
        {
          id: { videoId: "dQw4w9WgXcQ" },
          snippet: { title: "Stay positive 💖 (Fallback Song)" },
        },
      ];
    }

    // 💬 Fetch Quote from ZenQuotes API
    const quoteRes = await fetch("https://zenquotes.io/api/random");
    const quoteData = await quoteRes.json();
    const quote = quoteData[0]?.q + " — " + quoteData[0]?.a;

    res.json({ songs, quote });
  } catch (error) {
    console.error("Recommendation error:", error);
    res.status(500).json({ message: error.message });
  }
});



export default router;
