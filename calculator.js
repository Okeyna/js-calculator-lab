// Calculator function that performs basic arithmetic operations: addition, subtraction, multiplication, and division.
// It now also tracks operation history internally and provides a method to display it.
const calculator = () => { 
    
    // Internal array to store the history of all calculations
    const history = [];

    // Helper function to log operations to history before returning the result
    const addToHistory = (operation, a, b, result) => {
        history.push({
            operation,
            operand1: a,
            operand2: b,
            result,
        });
    };

    // Addition: Checks for valid input, performs addition, and logs to history
    const add = (a, b) => {
        if (typeof a !== 'number' || typeof b !== 'number') {
            const errorMsg = 'Both arguments must be numbers';
            addToHistory('add', a, b, errorMsg); // Log the error to history
            return errorMsg;
        }
        const sum = a + b;
        addToHistory('add', a, b, sum); // Log successful operation
        return sum;
    };

    // Subtraction: Checks for valid input, performs subtraction, and logs to history
    const subtract = (a, b) => {
        if (typeof a !== 'number' || typeof b !== 'number') {
            const errorMsg = 'Both arguments must be numbers';
            addToHistory('subtract', a, b, errorMsg); // Log the error to history
            return errorMsg;
        }
        const difference = a - b;
        addToHistory('subtract', a, b, difference); // Log successful operation
        return difference;
    };

    // Multiplication: Checks for valid input, performs multiplication, and logs to history
    const multiply = (a, b) => {
        if (typeof a !== 'number' || typeof b !== 'number') {
            const errorMsg = 'Both arguments must be numbers'; 
            addToHistory('multiply', a, b, errorMsg); // Log the error to history
            return errorMsg;
        }
        const product = a * b;
        addToHistory('multiply', a, b, product); // Log successful operation
        return product;
    };

    // Division: Checks for valid input and division by zero, performs division, and logs to history
    const divide = (a, b) => {
        if (typeof a !== 'number' || typeof b !== 'number') {
            const errorMsg = 'Both arguments must be numbers';
            addToHistory('divide', a, b, errorMsg); // Log the error to history
            return errorMsg;
        }
        if (b === 0) {
            const errorMsg = 'Cannot divide by zero';
            addToHistory('divide', a, b, errorMsg); // Log the error to history
            return errorMsg;
        }
        const quotient = a / b;
        addToHistory('divide', a, b, quotient); // Log successful operation
        return quotient;
    };

    // New method to retrieve the full history of operations
    const getHistory = () => {
        return history;
    };

    // New method to clear the history if needed
    const clearHistory = () => {
        history.length = 0;
        return 'History cleared';
    };

    return {
        add,
        subtract,
        multiply,
        divide,
        getHistory,
        clearHistory
    };
};

// Instantiate the calculator
const calc = calculator();

// Perform operations
// We will now display the history to verify the "Track Operation History" requirement.

calc.add(5, -3); // 2
calc.subtract(-5, 3); // -8
calc.multiply(5, 3); // 15
calc.divide(5, 5); // 1
calc.divide(5, 0); // Error: Cannot divide by zero
calc.add(5, '3'); // Error: Both arguments must be numbers
calc.subtract('5', 3); // Error: Both arguments must be numbers
calc.multiply(5, '3'); // Error: Both arguments must be numbers
calc.divide('5', 3); // Error: Both arguments must be numbers

// Display the history of operations
console.log('--- Operation History ---');
const operationHistory = calc.getHistory();

if (operationHistory.length === 0) {
    console.log('No operations performed yet.');
} else {
    operationHistory.forEach((entry, index) => {
        console.log(`Entry ${index + 1}: ${entry.operation}(${entry.operand1}, ${entry.operand2}) = ${entry.result}`);
    });
}

console.log('-------------------------');

calc.clearHistory(); // Clear the history
console.log(calc.getHistory()); // Should show an empty array

module.exports = {
    calculator
};