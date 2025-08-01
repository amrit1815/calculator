// Get references to the display and all buttons
const display = document.getElementById('display');
const buttons = document.querySelectorAll('.button');

// State variables for calculation
let currentInput = '0';
let previousInput = '';
let operator = null;
let waitingForSecondOperand = false;

// Function to update the display
function updateDisplay() {
    display.value = currentInput;
}

// Function to handle number and decimal input
function handleNumber(number) {
    if (waitingForSecondOperand) {
        currentInput = number;
        waitingForSecondOperand = false;
    } else {
        currentInput = currentInput === '0' ? number : currentInput + number;
    }
    updateDisplay();
}

// Function to handle operator input
function handleOperator(nextOperator) {
    const inputValue = parseFloat(currentInput);

    if (operator && waitingForSecondOperand) {
        operator = nextOperator;
        return;
    }

    if (previousInput === '') {
        previousInput = inputValue;
    } else if (operator) {
        const result = operate(operator, parseFloat(previousInput), inputValue);
        currentInput = String(result);
        previousInput = result;
    }

    waitingForSecondOperand = true;
    operator = nextOperator;
    updateDisplay();
}

// Function to perform the calculation
function operate(op, num1, num2) {
    switch (op) {
        case '+':
            return num1 + num2;
        case '-':
            return num1 - num2;
        case '*':
            return num1 * num2;
        case '/':
            // Handle division by zero
            if (num2 === 0) {
                return 'Error';
            }
            return num1 / num2;
        default:
            return num2;
    }
}

// Function to reset the calculator
function clear() {
    currentInput = '0';
    previousInput = '';
    operator = null;
    waitingForSecondOperand = false;
    updateDisplay();
}

// Function to handle equals button
function handleEquals() {
    if (operator === null || waitingForSecondOperand) {
        return;
    }
    const inputValue = parseFloat(currentInput);
    const result = operate(operator, parseFloat(previousInput), inputValue);
    currentInput = String(result);
    previousInput = '';
    operator = null;
    waitingForSecondOperand = false;
    updateDisplay();
}

// Add event listeners to all buttons
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.dataset.value;
        if (value >= '0' && value <= '9' || value === '.') {
            handleNumber(value);
        } else if (value === '+' || value === '-' || value === '*' || value === '/') {
            handleOperator(value);
        } else if (value === '=') {
            handleEquals();
        } else if (value === 'C') {
            clear();
        }
    });
});

// Add keyboard support
document.addEventListener('keydown', (event) => {
    const key = event.key;
    if (key >= '0' && key <= '9' || key === '.') {
        event.preventDefault(); // Prevent default browser actions
        handleNumber(key);
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        event.preventDefault();
        handleOperator(key);
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        handleEquals();
    } else if (key === 'Backspace') {
        event.preventDefault();
        // Simple backspace logic
        currentInput = currentInput.slice(0, -1) || '0';
        updateDisplay();
    } else if (key === 'Escape') {
        event.preventDefault();
        clear();
    }
});

// Initialize the display
updateDisplay();
