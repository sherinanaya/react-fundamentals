import { useState } from "react";

function CounterTask() {

  // State for counter value
  const [count, setCount] = useState(0);

  // State for increment/decrement step
  const [step, setStep] = useState(1);

  // Increase counter
  function increase() {
    setCount((previousCount) => previousCount + step);
  }

  // Decrease counter
  function decrease() {
    setCount((previousCount) => Math.max(0, previousCount - step));
  }

  // Reset counter
  function reset() {
    setCount(0);
  }

  return (
    <div className="counter-container">

      <h3>Counter: {count}</h3>

      <div className="button-group">

        <button onClick={decrease} disabled={count === 0}>
          Decrease
        </button>

        <button onClick={reset}>
          Reset
        </button>

        <button onClick={increase}>
          Increase
        </button>

      </div>

      <div className="step-container">

        <p>Select Step Size:</p>

        <button
          onClick={() => setStep(1)}
          className={step === 1 ? "selected" : ""}
        >
          1
        </button>

        <button
          onClick={() => setStep(5)}
          className={step === 5 ? "selected" : ""}
        >
          5
        </button>

      </div>

    </div>
  );
}

export default CounterTask;