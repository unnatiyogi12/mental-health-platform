import { useState, useEffect, useRef } from "react";
import styles from "./moodrecommendation.module.css";

export default function MoodRecommendation({ mood }) {
  const [songs, setSongs] = useState([]);
  const [quote, setQuote] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // chatbot states
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // ref for auto-scroll
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const fetchRecommendations = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(
          `http://localhost:5000/api/moods/recommendations/${mood}`
        );
        if (!res.ok) throw new Error("Failed to fetch recommendations");

        const data = await res.json();
        setSongs(data.songs || []);
        setQuote(data.quote || "Keep smiling, life is beautiful 🌸");
      } catch (err) {
        setError("Could not load recommendations. Try again later!");
        console.error("Error fetching recommendations:", err);
      } finally {
        setLoading(false);
      }
    };

    if (mood) fetchRecommendations();
  }, [mood]);

  // auto-scroll when messages update
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  // 💬 Chatbot send message
  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { role: "user", text: input }];
    setMessages(newMessages);
    setInput("");

    setIsTyping(true);

    try {
      const res = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input, mood }), // mood bhi bhej diya
      });

      const data = await res.json();
      setMessages([
        ...newMessages,
        { role: "bot", text: data.reply || "Hmm, I’m thinking 🤔" },
      ]);
    } catch (err) {
      setMessages([
        ...newMessages,
        { role: "bot", text: "⚠️ Sorry, I couldn't respond right now." },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className={styles.moodBox}>
      <h2 className={styles.moodTitle}>🌟 Recommendations for mood: {mood}</h2>

      {loading && <p className={styles.loading}>⏳ Loading recommendations...</p>}
      {error && <p className={styles.error}>{error}</p>}

      {/* 🎶 Songs */}
      {!loading && songs.length > 0 && (
        <>
          <h3 className={styles.moodSubtitle}>🎶 Songs for You</h3>
          <div className={styles.songContainer}>
            {songs.map((song, i) => {
              const videoId = song.id?.videoId || song.id; // fallback
              return (
                <iframe
                  key={i}
                  src={`https://www.youtube.com/embed/${videoId}`}
                  title={song.snippet?.title || `Song ${i + 1}`}
                  className={styles.songFrame}
                  allow="autoplay; encrypted-media"
                ></iframe>
              );
            })}

          </div>
        </>
      )}

      {/* 💬 Quote */}
      {!loading && (
        <>
          <h3 className={styles.moodSubtitle}>💬 Inspirational Quote</h3>
          <p className={styles.moodQuote}>{quote}</p>
        </>
      )}

      {/* 🤖 Chatbot */}
      <div className={styles.chatBox}>
        <h3 className={styles.moodSubtitle}>🤖 Share Your Feelings</h3>
        <div className={styles.messages}>
          {messages.map((msg, i) => (
            <p
              key={i}
              className={msg.role === "user" ? styles.userMsg : styles.botMsg}
            >
              {msg.text}
            </p>
          ))}
          {isTyping && <p className={styles.botMsg}>🤖 is typing...</p>}
          <div ref={messagesEndRef} />
        </div>
        <div className={styles.inputRow}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Tell me how you feel..."
            className={styles.chatInput}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();   // ⬅️ yeh line nayi add hogi
                sendMessage();
              }
            }}
          />

          <button onClick={sendMessage} className={styles.chatBtn}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
