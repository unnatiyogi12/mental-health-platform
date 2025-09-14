import { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import MoodLogger from "./components/MoodLogger";
import MoodList from "./components/MoodList";
import Signup from "./components/SignUp";
import Login from "./components/Login";
import EntryPage from "./components/EntryPage";
import { MoodProvider } from "./context/MoodContext";
import './App.css';

function App() {
  const [userLoggedIn, setUserLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [showEntryPage, setShowEntryPage] = useState(true);
  const location = useLocation();

  useEffect(() => {
    // Hide entry page when not on the home route
    if (location.pathname !== '/') {
      setShowEntryPage(false);
    } else {
      setShowEntryPage(true);
    }
  }, [location]);

  const handleLogin = (name) => {
    setUserName(name);
    setUserLoggedIn(true);
    setShowEntryPage(false);
  };

  return (
    <MoodProvider>
      <div className="app-container">
        <Navbar />
        <div className="main-content">
          {/* Show EntryPage only on home route */}
          {showEntryPage && !userLoggedIn && (
            <EntryPage onEnter={handleLogin} />
          )}
          
          {/* Routes for other pages */}
          <Routes>
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/mood-logger" element={<MoodLogger />} />
            <Route path="/mood-list" element={<MoodList />} />
          </Routes>
        </div>
      </div>
    </MoodProvider>
  );
}

export default App;