export function calculate(firstNum, secondNum, operator) {
    switch (operator) {
        case "+":
            return firstNum + secondNum;

        case "-":
            return firstNum - secondNum;

        case "x":
            return firstNum * secondNum;

        case "/":
            if (operator === 0) {
                return "Cannot divide by zero!";
            }

            return firstNum / secondNum;

        default:
            return "Invalid operator";
    }
}