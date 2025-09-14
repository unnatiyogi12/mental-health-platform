import { useState, useContext } from "react";
import EmojiPicker from "emoji-picker-react";
import { MoodContext } from "../context/MoodContext";
import MoodRecommendation from "./MoodRecommendation";
import styles from "./MoodLogger.module.css";

function MoodLogger() {
  const [mood, setMood] = useState("");
  const [notes, setNotes] = useState("");
  const [showPicker, setShowPicker] = useState(false);
  const [loggedMoods, setLoggedMoods] = useState([]); // 👈 saare moods track karne ke liye
  const { addMood } = useContext(MoodContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mood) {
      addMood({ mood, notes });
      setLoggedMoods((prev) => [...prev, { mood, notes }]); // 👈 list me add karo
      setMood("");
      setNotes("");
      setShowPicker(false);
    }
  };

  return (
    <div className={styles.moodLoggerContainer}>
      <form onSubmit={handleSubmit} className={styles.moodLoggerForm}>
        <h2 className={styles["mood-logger-title"]}>Log Your Mood</h2>
        <div className={styles["mood-picker"]}>
          <button
            type="button"
            className={styles["mood-picker-button"]}
            onClick={() => setShowPicker(!showPicker)}
          >
            {mood || "Select Mood"}
          </button>
          {showPicker && (
            <EmojiPicker
              onEmojiClick={(emojiObject) => setMood(emojiObject.emoji)}
              className={styles["emoji-picker"]}
            />
          )}
        </div>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Add notes (optional)"
          className={styles["mood-notes"]}
        />
        <button type="submit" className={styles["mood-submit-button"]}>
          Log Mood
        </button>
      </form>

      {/* ✅ Har logged mood ke liye recommendation show karo */}
      {loggedMoods.length > 0 && (
        <div className={styles.recommendationsSection}>
          <h2>✨ Your Mood Recommendations</h2>
          {loggedMoods.map((entry, index) => (
            <div key={index} className={styles.moodRecommendationBox}>
              <MoodRecommendation mood={entry.mood} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MoodLogger;
