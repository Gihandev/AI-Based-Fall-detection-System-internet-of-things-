
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import './App.css';

function App() {
  const [steps, setSteps] = useState(0); // Step counter
  const [fallDetected, setFallDetected] = useState(false); // Fall alert

  const stepGoal = 100; // Goal set to 100 steps for the circular bar

  // Fetch the latest data from the backend
  const fetchData = async () => {
    try {
      const response = await axios.get('http://localhost:3000/get-data');
      const latestData = response.data[response.data.length - 1]; // Get the latest entry

      if (latestData) {
        setSteps(latestData.steps); // Update step count

        if (latestData.fall && !fallDetected) {
          setFallDetected(true); // Trigger fall alert
        }
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  // Poll the server every second
  useEffect(() => {
    const interval = setInterval(fetchData, 1000);
    return () => clearInterval(interval); // Cleanup
  }, []);

  // Close the popup alert
  const closePopup = () => {
    setFallDetected(false);
  };

  // Calculate the progress as a percentage of the 100-step goal
  const progress = Math.min((steps / stepGoal) * 100, 100); // Cap at 100%

  return (
    <div
      style={{
        textAlign: 'center',
        height: '100vh', // Ensure full-screen height'
        backgroundImage: 'url("https://unsplash.com/photos/rCOWMC8qf8A/download?ixid=M3wxMjA3fDB8MXxzZWFyY2h8NjR8fFBhdGllbnQlMjBIZWFsdGglMjBDYXJlJTIwU3lzdGVtJTIwaW1hZ2V8ZW58MHx8fHwxNzI5MDYzODk5fDA&force=true&w=2400")', // Replace with your desired image URL
        backgroundPosition: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)', // Fallback color if image fails to load
        backgroundBlendMode: 'overlay', // Blend image with background color
      }}
    >
      <br></br>
      <h1 style={{ color: 'white' }}>Smart Rehabilitation and Patient Health Care System</h1>
      <br />
  
      {/* Circular Progress Bar with Step Count */}
      <div style={{ width: '200px', margin: 'auto' }}>
        <CircularProgressbar
          value={progress} // Progress based on steps out of 100
          text={`${steps} Steps`} // Show step count inside
          styles={buildStyles({
            textSize: '16px',
            pathColor: '#4caf50',
            textColor: '#fff', // Adjusted for better contrast
            trailColor: '#d6d6d6',
          })}
        />
      </div>
  
      {/* Fall Detection Popup Alert */}
      {fallDetected && (
        <div
          style={{
            position: 'fixed',
            top: '60%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            backgroundColor: 'white',
            border: '2px solid red',
            padding: '20px',
            boxShadow: '0 0 10px rgba(0,0,0,0.5)',
            zIndex: 1000,
          }}
        >
          <h2 style={{ color: 'red' }}>⚠️ Fall Detected!!!</h2>
          <p>Please Check Immediately.</p>
          <button
            onClick={closePopup}
            style={{
              backgroundColor: 'red',
              color: 'white',
              border: 'none',
              padding: '10px 20px',
              cursor: 'pointer',
            }}
          >
            Close
          </button>
        </div>
      )}
    </div>
  );  
}

export default App;
