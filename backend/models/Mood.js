// backend/models/Mood.js
import mongoose from "mongoose";

const moodSchema = new mongoose.Schema({
  mood: {
    type: String,
    required: true
  },
  note: {
    type: String,
    default: ""
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // ye mood kis user ka hai
    required: true
  }
}, { timestamps: true });

const Mood = mongoose.model("Mood", moodSchema);
export default Mood;
