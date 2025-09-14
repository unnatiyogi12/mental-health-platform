// EntryPage.jsx
import React, { useState, useEffect } from 'react';
import styles from './EntryPage.module.css';

const EntryPage = ({ onEnter }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentMood, setCurrentMood] = useState('happy');
  const [name, setName] = useState('');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    // Animation on component mount
    setIsVisible(true);
    
    // Rotate through moods for demo effect
    const moodInterval = setInterval(() => {
      const moods = ['happy', 'excited', 'calm', 'grateful', 'energetic'];
      const randomMood = moods[Math.floor(Math.random() * moods.length)];
      setCurrentMood(randomMood);
    }, 2000);
    
    return () => clearInterval(moodInterval);
  }, []);

  const handleGetStarted = () => {
    if (name.trim()) {
      onEnter(name);
    } else {
      setShowForm(true);
    }
  };

  return (
    <div className={`${styles.container} ${isVisible ? styles.visible : ''}`}>
      <div className={styles.backgroundAnimation}>
        <div className={styles.circle}></div>
        <div className={styles.circle}></div>
        <div className={styles.circle}></div>
      </div>
      
      <div className={styles.content}>
        <div className={styles.logo}>
          <i className="fas fa-smile-beam"></i>
          <h1>MoodFlow</h1>
        </div>
        
        <div className={styles.tagline}>
          <h2>Track Your Emotions, Understand Yourself</h2>
          <p>Your personal journey to emotional awareness starts here</p>
        </div>
        
        <div className={styles.moodDisplay}>
          <div className={`${styles.moodIcon} ${styles[currentMood]}`}>
            {currentMood === 'happy' && <i className="fas fa-smile"></i>}
            {currentMood === 'excited' && <i className="fas fa-grin-stars"></i>}
            {currentMood === 'calm' && <i className="fas fa-meh"></i>}
            {currentMood === 'grateful' && <i className="fas fa-grin-hearts"></i>}
            {currentMood === 'energetic' && <i className="fas fa-laugh-squint"></i>}
          </div>
          <p>Today I'm feeling <span className={styles.moodText}>{currentMood}</span></p>
        </div>
        
        <div className={`${styles.nameForm} ${showForm ? styles.active : ''}`}>
          <input
            type="text"
            placeholder="Enter your name to begin..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleGetStarted()}
          />
          <button onClick={handleGetStarted}>
            Start Tracking
            <i className="fas fa-arrow-right"></i>
          </button>
        </div>
        
        <div className={styles.features}>
          <div className={styles.feature}>
            <i className="fas fa-chart-line"></i>
            <h3>Visual Insights</h3>
            <p>See patterns in your mood over time with beautiful charts</p>
          </div>
          <div className={styles.feature}>
            <i className="fas fa-lock"></i>
            <h3>Private & Secure</h3>
            <p>Your emotional data belongs only to you</p>
          </div>
          <div className={styles.feature}>
            <i className="fas fa-bell"></i>
            <h3>Daily Reminders</h3>
            <p>Never forget to track your mood with gentle notifications</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EntryPage;