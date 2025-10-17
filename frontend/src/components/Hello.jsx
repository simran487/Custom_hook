// src/components/Hello.jsx
import React from "react";
import useHello from "../hooks/useHello.jsx";

const Hello = () => {
  const { message, changeMessage } = useHello();

  return (
    <div>
      <h2>{message}</h2>
      <button onClick={changeMessage}>Click Me</button>
    </div>
    
  );
};


export default Hello;
