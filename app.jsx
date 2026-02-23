import { useState, useEffect } from "react";

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [count, setCount] = useState(0);
  const [darkTheme, setDarkTheme] = useState(false);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    console.log("Component Loaded Successfully");
  }, []);

  const toggleLogin = () => {
    setIsLoggedIn(prev => !prev);
  };

  const increaseCount = () => {
    setCount(prev => prev + 1);
  };

  const toggleTheme = () => {
    setDarkTheme(prev => !prev);
  };

  const appStyle = {
    backgroundColor: darkTheme ? "#1e1e1e" : "#f9f9f9",
    color: darkTheme ? "#ffffff" : "#000000",
    minHeight: "100vh",
    padding: "30px",
    textAlign: "center",
    transition: "0.3s ease"
  };

  const buttonStyle = {
    padding: "10px 15px",
    margin: "10px",
    cursor: "pointer",
    borderRadius: "5px",
    border: "none"
  };

  return (
    <div style={appStyle}>
      <h1>Student Interaction Panel</h1>

      <h2>{isLoggedIn ? "User Logged In" : "User Logged Out"}</h2>
      {isLoggedIn && <p>Welcome back, Student!</p>}
      <button style={buttonStyle} onClick={toggleLogin}>
        {isLoggedIn ? "Logout" : "Login"}
      </button>

      <hr />

      <h2>Total Clicks: {count}</h2>
      <button style={buttonStyle} onClick={increaseCount}>
        Click Me
      </button>

      <hr />

      <button style={buttonStyle} onClick={toggleTheme}>
        Switch to {darkTheme ? "Light" : "Dark"} Theme
      </button>

      <hr />

      <h2>Feedback</h2>
      <input
        type="text"
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        placeholder="Enter your feedback"
        style={{ padding: "8px", width: "250px" }}
      />
      <p>
        Live Feedback: {feedback ? feedback : "No feedback given yet"}
      </p>

    </div>
  );
}

export default App;