export default function calculate(firstNum, secondNum, operator) {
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

//test cases
console.log(calculate(5, 3, "+"));

console.log(calculate(10, 5, "-"));

console.log(calculate(4, 3, "x"));

console.log(calculate(20, 4, "/"));

console.log(calculate(10, 0, "÷"));