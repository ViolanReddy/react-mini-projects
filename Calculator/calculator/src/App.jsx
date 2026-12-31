import { useState } from "react";
import { calculate } from "./calculatorLogic";
import "./App.css";

function App() {
  // store displayed number
  const [display, setDisplay] = useState("0");

  // store first number
  const [firstNum, setFirstNum] = useState(null);

  // store operator selected
  const [operator, setOperator] = useState(null);
  
  // check if we are waiting for a second number
  const [waitSecondNum, setWaitSecondNum] = useState(false);

  const buttons = [
    "AC", "BACK", "%", "/",
    "7", "8", "9", "x",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "0", ".", "="
  ]

  function buttonClick(button) {
    if (button === "AC") {
      setDisplay(0);
      setFirstNum(null);
      setOperator(null);
      SetWaitSecondNum(false);
    }
    else if (button === "BACK") {
      setDisplay(previousDisplay => {
        if (previousDisplay.length === 1) {
          return "0";
        }
        return previousDisplay.slice(0, -1);
      });
    }

    if (!isNaN(button) && button !== "") {

      if (waitSecondNum) {
        setDisplay(button);
        SetWaitSecondNum(false);
      } else {
        setDisplay(previousDisplay => 
          previousDisplay === "0" ? button : previousDisplay + button
        );
      }
    }

    else if (button === ".") {
      if(waitSecondNum) {
        setDisplay("0.");
        setWaitSecondNum(false);
      } else {
        setDisplay(previousDisplay => 
          previousDisplay.includes(".") ? previousDisplay : previousDisplay + "."
        );
      }
    }

    else if (["+", "-", "x", "/"].includes(button)) {
      setFirstNum(Number(display));
      setOperator(button);
      setWaitSecondNum(true);
    }

    else if (button === "=") {
      const secondNum = Number(display);

      const result = calculate(firstNum, secondNum, operator);

      setDisplay(String(result));

      setFirstNum(null);
      setOperator(null);
      setWaitSecondNum(true);
    }
  }

  return (
    <div className="calculator">

      <div className="display">
        {display}
      </div>

      <div className="buttons">
        {buttons.map((button, index) => (
          <button key={index} onClick={() => buttonClick(button)}>{button}</button>
        ))}
      </div>
    </div>
  );
}

export default App;