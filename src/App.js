import React, { use, useEffect, useState } from 'react';
import './App.css';

function App() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

  const formatTime = (totalSeconds) => {
    const minutes = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
  }

  useEffect(
    () => {
      let intervalId;
      if (isRunning) {
        intervalId = setInterval(() => {
          setSeconds(seconds => seconds + 1);
        }, 1000);
      }
      return () => clearInterval(intervalId);
    }
  , [isRunning]);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Study Timer</h1>
        <div>{formatTime(seconds)}</div>
      </header>
    </div>
  );
}

export default App;
