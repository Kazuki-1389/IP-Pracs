// calculator.js

// Get command-line arguments
const args = process.argv.slice(2); // [num1, operator, num2]

if (args.length !== 3) {
  console.log("Usage: node calculator.js <num1> <operator> <num2>");
  console.log("Example: node calculator.js 10 + 5");
  process.exit(1);
}

const num1 = parseFloat(args[0]);
const operator = args[1];
const num2 = parseFloat(args[2]);
let result;

// Perform calculation based on operator
switch (operator) {
  case '+':
    result = num1 + num2;
    break;
  case '-':
    result = num1 - num2;
    break;
  case '*':
    result = num1 * num2;
    break;
  case '/':
    result = num2 !== 0 ? num1 / num2 : "Error: Division by zero";
    break;
  default:
    result = "Invalid operator! Use +, -, *, or /";
}

// Display result
console.log(`Result: ${result}`);
