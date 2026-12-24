import { useEffect, useState } from "react";
import "./App.css";
import Button from "./components/Button";

type ToastPosition = "top-right" | "top-left" | "bottom-right" | "bottom-left";

const buttonData = [
  {
    id: 1,
    variant: "default",
    description: "Event has been created",
  },
  {
    id: 2,
    variant: "success",
    description: "Event has been created",
  },
  {
    id: 3,
    variant: "info",
    description: "Arrive 10 minutes before the event",
  },
  {
    id: 4,
    variant: "warning",
    description: "The event cannot start before 8:00 AM",
  },
  {
    id: 5,
    variant: "error",
    description: "The event could not be created",
  },
];

type Toast = {
  id: number;
  description: string;
  variant: string;
  duration: number;
};

function App() {
  const [notifications, setNotifications] = useState<Toast[]>([]);

  const [position, setPosition] = useState<ToastPosition>("top-right");

  const handleButtonNotification = (
    description: string,
    variant: string,
    id: number,
  ) => {
    console.log(description, variant, id);

    const data = {
      id,
      variant,
      description,
      duration: 3000
    };
    setNotifications((prev) => [...prev, data]);
  };

  const handleNotificationClose = (id: number) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id));
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      console.log("Inside SetTimeout");
    }, 3000);

    return () => clearTimeout(timer);
  }, [notifications]);

  console.log(notifications);
  return (
    <>
      <div>
        <h3>Toast Notification - Machine Coding</h3>
      </div>
      <div className="position-selector">
        <h4>Select Position:</h4>

        <button onClick={() => setPosition("top-right")}>Top Right</button>

        <button onClick={() => setPosition("top-left")}>Top Left</button>

        <button onClick={() => setPosition("bottom-right")}>
          Bottom Right
        </button>

        <button onClick={() => setPosition("bottom-left")}>Bottom Left</button>
      </div>
      <div className="button-main-container">
        {buttonData.map((item) => (
          <div key={item.id} className="button-main-container">
            <Button item={item} onClick={handleButtonNotification} />
          </div>
        ))}
      </div>

      <div className={`toast-main-container ${position}`}>
        {notifications.map((item) => (
          <div
            key={item.id}
            className={`toast-container toast-${item.variant}`}
          >
            <span className="toast-description">{item.description}</span>

            <button
              className="toast-close"
              onClick={() => handleNotificationClose(item.id)}
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
