import { useEffect, useRef, useState } from "react";

type TypeEffectProps = {
  speed: number;
  text: string;
};

const TypingEffect = ({ text, speed }: TypeEffectProps) => {
  const [runningText,setRunningText] = useState("");
  const [index, setIndex] = useState(0);
  const timerRef = useRef(0);

  function generateText(){
    clearTimeout(timerRef.current);
    const typingSpeed = 5000 / speed;
    if(index < text.length){
        timerRef.current = setTimeout(() => {
            setRunningText(runningText + text[index]);
            setIndex((prev) => prev + 1);
        },typingSpeed)
    }else{
        clearTimeout(timerRef.current)
    }
  }

  useEffect(() => {
    generateText();

    return () => {
        clearTimeout(timerRef.current);
    }
  },[runningText,index])

  return (
    <>
      <div className="typingArea">
        {runningText}
        <span className="cursor-blink"></span>
      </div>
     
    </>
  );
};

export default TypingEffect;
