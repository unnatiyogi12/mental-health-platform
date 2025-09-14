// import dotenv from "dotenv"; //secret config variables ko manage karne ke liye
// dotenv.config()

import dotenv from "dotenv";
dotenv.config();
import express from "express";
import mongoose from "mongoose";
import authRoutes from "./routes/auth.js"
import moodRoutes from "./routes/Mood.js";
import chatRoutes from "./routes/chat.js";

import cors from "cors";  //React aur Express ko connect karne ke liye
console.log("GEMINI_API_KEY from env:", process.env.GEMINI_API_KEY? "Loaded ✅" : "Missing ❌");
console.log("JWT_SECRET from env:", process.env.JWT_SECRET);
console.log("MONGO_URI from env:", process.env.MONGO_URI);
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/chat", chatRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/moods", moodRoutes);

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log(err));

app.get("/", (req, res) => {
  res.send("API is running...");
});

app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});