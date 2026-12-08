import { useState } from "react";

import "./App.css";

type HISTORY_TYPE = {
  id: number;
  operation: "Increment" | "Decrement" | "RESET";
  previousValue: number;
  currentValue: number;
};

function App() {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState<HISTORY_TYPE[]>([]);
  const [currentIdx, setCurrentIdx] = useState(-1);

  const handleIncrementCount = () => {
    const previousValue = count;
    const currentValue = previousValue + 1;
    setCount(currentValue);

    const newValue: HISTORY_TYPE = {
      id: Date.now(),
      operation: "Increment",
      previousValue,
      currentValue,
    };

    setHistory((prev) => [...prev, newValue]);
    setCurrentIdx(history.length);
  };

  console.log(history, currentIdx);

  const handleDecrementCount = () => {
    if (count === 0) return;
    const previousValue = count;
    const currentValue = count - 1;
    setCount(currentValue);
    const newValue: HISTORY_TYPE = {
      id: Date.now(),
      operation: "Decrement",
      previousValue,
      currentValue,
    };
    setCurrentIdx(history.length);
    setHistory((prev) => [...prev, newValue]);
  };

  const handleReset = () => {
    if (count === 0) return;
    const previousValue = count;
    const currentValue = 0;
    setCount(currentValue);

    const newValue: HISTORY_TYPE = {
      id: Date.now(),
      operation: "RESET",
      previousValue,
      currentValue,
    };
    setCurrentIdx(history.length);
    setHistory((prev) => [...prev, newValue]);
  };

  const handleUndoOperation = () => {
    if (currentIdx < 0) return;
    const lastValue = history[currentIdx].previousValue;
    const previousValue = lastValue;
    const currentValue = previousValue;
    setCount(currentValue);
    setCurrentIdx((prev) => prev - 1);
  };

  const handleRedoOperation = () => {
    if (currentIdx >= history.length - 1) return;
    const nextIdx = currentIdx + 1;
    const nextOperation = history[nextIdx];
    setCount(nextOperation.currentValue);
    setCurrentIdx(nextIdx);
  };
  return (
    <>
      <div className="counter-main">
        <button type="button" className="counter" onClick={handleUndoOperation}>
          ↩️
        </button>

        <button
          type="button"
          className="counter"
          onClick={handleDecrementCount}
        >
          -
        </button>
        <span>{count}</span>
        <button
          type="button"
          className="counter"
          onClick={handleIncrementCount}
        >
          +
        </button>
        <button type="button" className="counter" onClick={handleRedoOperation}>
          ↪️
        </button>
        <button type="button" className="counter" onClick={handleReset}>
          Reset
        </button>
      </div>
    </>
  );
}

export default App;

/*

{
  id: number,
  operation: "Increment" | "Decrement",
  previousValue: number,
  currentValue: number

}

*/
