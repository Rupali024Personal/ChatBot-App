import React from "react";
import { TypeAnimation } from "react-type-animation";

const TypingAnim = () => {
  return (
    <TypeAnimation
      sequence={[
        "Chat With Your OWN AI", // Types 'One'
        1000, // Waits 1s
        "Build With Gemini AI", // Deletes 'One' and types 'Two'
        2000, // Waits 2s
        "Your Own Customized AI Chatbot", // Types 'Three' without deleting 'Two'
        1500,
        () => {
          console.log("Sequence completed");
        },
      ]}
      wrapper="span"
      cursor={true}
      speed={50}
      repeat={Infinity}
      style={{
        fontSize: "60px",
        display: "inline-block",
        color: "white",
        textShadow: "1px 1px 20px #000",
      }}
    />
  );
};

export default TypingAnim;
