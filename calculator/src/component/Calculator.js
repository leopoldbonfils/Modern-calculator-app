import React, { useState } from "react";
import './Calculator.css';

export default function Calculator() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput(input + value);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleEqual = () => {
    try {
      setInput(eval(input).toString());
    } catch (e) {
      setInput("Error");
    }
  };

  return (
    <div className="container">
      <div className="display">{input || "0"}</div>

      <div className="grid">
        <button className="btn light" onClick={handleClear}>AC</button>
        <button className="btn light" onClick={() => handleClick("%")}>%</button>
        <button className="btn light" onClick={() => setInput(input.slice(0, -1))}>⌫</button>
        <button className="btn orange" onClick={() => handleClick("/")}>÷</button>

        {[7,8,9].map(n => (
          <button key={n} className="btn dark" onClick={() => handleClick(n.toString())}>{n}</button>
        ))}
        <button className="btn orange" onClick={() => handleClick("*")}>×</button>

        {[4,5,6].map(n => (
          <button key={n} className="btn dark" onClick={() => handleClick(n.toString())}>{n}</button>
        ))}
        <button className="btn orange" onClick={() => handleClick("-")}>−</button>

        {[1,2,3].map(n => (
          <button key={n} className="btn dark" onClick={() => handleClick(n.toString())}>{n}</button>
        ))}
        <button className="btn orange" onClick={() => handleClick("+")}>+</button>

        <button className="btn dark span2" onClick={() => handleClick("0")}>0</button>
        <button className="btn dark" onClick={() => handleClick(".")}>.</button>
        <button className="btn orange" onClick={handleEqual}>=</button>
      </div>
    </div>
  );
}
