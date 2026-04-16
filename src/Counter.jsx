import { useState, useRef } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  const intervalRef = useRef(null);
  const startCounter = () => {
    if (intervalRef.current !== null) return; // Prevent multiple intervals
    intervalRef.current = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);
  };
  const stopCounter = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };
  const resetCounter = () => {
    stopCounter();
    setCount(0);
  };
  return (
    <div className="counter-container">
      <h1>Counter App</h1>
      <div className="counter">{count}</div>
      <div className="buttons">
        <button onClick={startCounter} className="start">
          Start
        </button>
        <button onClick={stopCounter} className="stop">
          Stop
        </button>
        <button onClick={resetCounter} className="reset">
          Reset
        </button>
      </div>
    </div>
  );
};
export default Counter;
