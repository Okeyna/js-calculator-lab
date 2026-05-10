# JavaScript Calculator Lab

This project implements a JavaScript-based calculator application designed to perform basic arithmetic operations while maintaining a persistent history of all calculations. It fulfills the requirements of **Summative Lab Part 1**, demonstrating the use of closures, error handling, and state management in JavaScript.

## 🚀 Features

- **Basic Arithmetic Operations**: Supports addition, subtraction, multiplication, and division.
- **Input Validation**: Ensures all operands are numbers; returns descriptive error messages for invalid inputs.
- **Division by Zero Protection**: Prevents division by zero and returns a clear error message.
- **Operation History Tracking**: Automatically logs every calculation (including errors) with:
  - Operation type
  - Operands
  - Result
- **History Retrieval & Display**: Provides methods to view and clear the operation history.

## 🛠️ How It Works

The calculator uses a **factory function pattern** (`calculator()`) to create instances with private state. This ensures the history is encapsulated and cannot be modified directly from outside the module.

### Key Components

1. **`calculator()`**: The main factory function that returns an object with calculator methods and history management.
2. **`history` Array**: Stores objects containing operation details.
3. **`addToHistory()`**: Helper function to log operations before returning results.
4. **`getHistory()`**: Returns the full array of logged operations.
5. **`clearHistory()`**: Resets the history log.

## 📦 Installation & Usage

### Prerequisites
- Node.js (v12 or higher recommended)
- A terminal or command prompt

### Running the Code

1. Save the code as `calculator.js`.
2. Run the script using Node:
   ```bash
   node calculator.js