// src/hooks/useHello.jsx
import { useState } from "react";

function useHello() {
  const [message, setMessage] = useState("Hello from custom hook!");

  const changeMessage = () => {
    setMessage("You clicked the button!");
  };

  return { message, changeMessage };
}

export default useHello;
