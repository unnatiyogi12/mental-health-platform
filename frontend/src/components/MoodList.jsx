import { useContext } from "react";
import { MoodContext } from "../context/MoodContext";
import styles from "./MoodList.module.css";

function MoodList() {
  const { moods } = useContext(MoodContext);

  return (
    <div className={styles.moodListContainer}>
      <h2 className={styles.moodListTitle}>Your Logged Moods</h2>
      {moods.length === 0 ? (
        <p className={styles.emptyMessage}>No moods logged yet.</p>
      ) : (
        <ul className={styles.moodList}>
          {moods.map((entry) => (
            <li key={entry.id} className={styles.moodItem}>
              <span className={styles.moodEmoji}>{entry.mood}</span>
              <span className={styles.moodNotes}>
                {entry.notes || "No notes added"}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default MoodList;
