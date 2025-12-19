// Array to store calculation history
const calculationHistory = [];

// Function to add calculation to history
function addToHistory(num1, operator, num2, result) {
  const calculation = {
    operand1: num1,
    operator: operator,
    operand2: num2,
    result: result
  };
  calculationHistory.push(calculation);
}

// Addition function
function add(num1, num2) {
  const result = num1 + num2;
  addToHistory(num1, '+', num2, result);
  return result;
}

// Subtraction function
function subtract(num1, num2) {
  const result = num1 - num2;
  addToHistory(num1, '-', num2, result);
  return result;
}

// Multiplication function
function multiply(num1, num2) {
  const result = num1 * num2;
  addToHistory(num1, '*', num2, result);
  return result;
}

// Division function
function divide(num1, num2) {
  if (num2 === 0) {
    console.log("Error: Division by zero is not allowed.");
    return null;
  }
  const result = num1 / num2;
  addToHistory(num1, '/', num2, result);
  return result;
}

// Function to display calculation history
function displayHistory() {
  if (calculationHistory.length === 0) {
    console.log("No calculations stored yet.");
    return;
  }
  
  console.log("=== Calculation History ===");
  calculationHistory.forEach((calc, index) => {
    console.log(`${index + 1}. ${calc.operand1} ${calc.operator} ${calc.operand2} = ${calc.result}`);
  });
}

// Example usage
console.log("Calculator Application");
console.log("=====================\n");

// Perform calculations
console.log("Addition: 10 + 5 =", add(10, 5));
console.log("Subtraction: 20 - 8 =", subtract(20, 8));
console.log("Multiplication: 6 * 7 =", multiply(6, 7));
console.log("Division: 100 / 4 =", divide(100, 4));
console.log("Division: 50 / 2 =", divide(50, 2));

console.log("\n");

// Display history
displayHistory();

// Export functions for testing
module.exports = {
  calculationHistory,
  add,
  subtract,
  multiply,
  divide,
  displayHistory,
  addToHistory
};
