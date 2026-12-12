import { useRef, useState } from "react";

type OTP_PROPS = {
  otpInputLength: number;
};

export const OTP = ({ otpInputLength }: OTP_PROPS) => {
  const inputRef = useRef<(HTMLInputElement | null)[]>([]);
  const [inputText, setInputText] = useState<string[]>(
    Array(otpInputLength).fill(""),
  );
  const handleInputBox = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number,
  ) => {
    const value = e.target.value;
    setInputText((prev) => {
       const updated = [...prev];
       updated[index] = value;
       return updated;
  })
    if (!/^\d?$/.test(value)) return;
    if (value.length === 1 && index < otpInputLength - 1) {
      inputRef?.current[index + 1]?.focus();
    }
  };

  const handleKeyDownEvent = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (e.key === "Backspace") {
      if (e.currentTarget.value === "" && index > 0) {
        inputRef?.current[index - 1]?.focus();
      }
    }
  };

  const handlePasteInput = (
    e: React.ClipboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    e.preventDefault();
    console.log(e, index);
    const pastedText = e.clipboardData.getData("text");
    setInputText(pastedText);
  };

  return (
    <div>
      {Array.from({ length: otpInputLength }, (_, index) => (
        <input
          ref={(e) => {
            inputRef.current[index] = e;
          }}
          style={{
            margin: "20px",
            height: "40px",
            width: "40px",
            padding: "4px",
            fontSize: "16px",
          }}
          key={index}
          type="text"
          maxLength={1}
          inputMode="numeric"
          value={inputText[index]}
          pattern="[0-9]"
          onChange={(e) => handleInputBox(e, index)}
          onKeyDown={(e) => handleKeyDownEvent(e, index)}
          onPaste={(e) => handlePasteInput(e, index)}
        />
      ))}
    </div>
  );
};
