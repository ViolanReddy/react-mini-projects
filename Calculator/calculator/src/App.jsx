import { useState } from "react";
import { calculate } from "./calculatorLogic";
import "./App.css";

function App() {
  // store displayed number
  const [display, setDisplay] = useState(0);

  // store first number
  const [firstNum, SetFirstNum] = useState(null);

  // store operator selected
  const [operator, SetOperator] = useState(null);
  
  // check if we are waiting for a second number
  const [waitSecondNum, SetWaitSecondNum] = useState(false);

  const buttons = [
    "AC", "BACK", "%", "/",
    "7", "8", "9", "x",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "0", ".", "="
  ]

  return (
    <div className="calculator">

      <div className="display">
        0
      </div>

      <div className="buttons">
        {buttons.map((button, index) => (
          <button key={index} onClick={() => console.log(button)}>{button}</button>
        ))}
      </div>
    </div>
  );
}

export default App;