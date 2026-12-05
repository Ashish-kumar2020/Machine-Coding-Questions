import { useEffect, useState } from "react";
import "./App.css";
import Modal from "./components/Modal";

function App() {
  const [isModalOpen, setisModalOpen] = useState(false);

  const handleModel = () => {
    setisModalOpen((prev) => !prev);
  };

  useEffect(() => {
    const handleKeyEvent = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setisModalOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyEvent);

    return () => {
      window.removeEventListener("keydown", handleKeyEvent)
    }
  },[isModalOpen]);

  return (
    <>
      <h3>Modal - Machine Coding Question</h3>
      <button onClick={handleModel}>Open Modal</button>
      <Modal isModalOpen={isModalOpen} onClose={handleModel} />
    </>
  );
}

export default App;
