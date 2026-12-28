import { useState, useEffect } from "react";

// Separate clock component
function DigitalClock() {

  const [time, setTime] = useState(new Date());

  useEffect(() => {

    // Execute every second
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // Cleanup function
    return () => {
      clearInterval(timer);
      console.log("Clock timer stopped");
    };

  }, []);

  return (
    <div className="clock-card">

      <h3>Digital Clock</h3>

      <h1>
        {time.toLocaleTimeString()}
      </h1>

      <p>
        {time.toLocaleDateString()}
      </p>

    </div>
  );
}

// Main Task component
function ClockTask() {

  const [showClock, setShowClock] = useState(true);

  return (
    <div className="clock-container">

      <button
        onClick={() => setShowClock(!showClock)}
      >
        {showClock ? "Hide Clock" : "Show Clock"}
      </button>

      {showClock && <DigitalClock />}

    </div>
  );
}

export default ClockTask;