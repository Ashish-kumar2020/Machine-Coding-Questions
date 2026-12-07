import { useEffect, useState } from "react";

const ProgressBar = () => {
  const [currPercent, setCurrPercent] = useState(0);

  useEffect(() => {
   const timer = setInterval(() => {
    setCurrPercent((prev) => {
    
        if(prev >= 100){
            clearInterval(timer);
            return 100;
        }
        return prev + 1;
    });
   },100)

    return () => clearInterval(timer);
  },[])

//   useEffect(() => {
//   console.log("Current Progress:", currPercent);
// }, [currPercent]);

  return (
    <div
      style={{
        width: "100%",
        height: "20px",
        border: "0.2px solid red",
        position: "relative",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: `${currPercent}%`,
          height: "100%",
          backgroundColor: "#22c55e",
        }}
      />

      <span
        style={{
          position: "absolute",
          left: "50%",
        }}
      >
        {currPercent}%
      </span>
    </div>
  );
};

export default ProgressBar;