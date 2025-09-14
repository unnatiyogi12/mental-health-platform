import { createContext, useState } from "react";

export const MoodContext = createContext();

export function MoodProvider({ children }) {
  const [moods, setMoods] = useState([]);

  const addMood = (moodEntry) => {
    setMoods((prev) => [...prev, { ...moodEntry, id: Date.now() }]);
  };

  return (
    <MoodContext.Provider value={{ moods, addMood }}>
      {children}
    </MoodContext.Provider>
  );
}
