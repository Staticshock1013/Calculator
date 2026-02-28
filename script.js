let display = document.querySelector('.display');
let currentValue = '0';
let previousValue = '';
let operator = '';
let shouldResetDisplay = false;

// Function to add numbers to the display
function appendNumber(num) {
    // If display shows 0 or we should reset, start fresh
    if (currentValue === '0' || shouldResetDisplay) {
        currentValue = num;
        shouldResetDisplay = false;
    } else {
        // Add the number to the current value
        currentValue += num;
    }
    updateDisplay();
}

// Function to add operators (+, -, *, /)
function appendOperator(op) {
    // If there's already an operator pending, calculate first
    if (operator !== '' && !shouldResetDisplay) {
        calculate();
    }
    
    previousValue = currentValue;
    operator = op;
    shouldResetDisplay = true;
}

// Function to update the display
function updateDisplay() {
    display.textContent = currentValue;
}

// Function to perform the calculation
function calculate() {
    if (operator === '' || previousValue === '') {
        return; // No calculation needed
    }

    let result;
    const prev = parseFloat(previousValue);
    const current = parseFloat(currentValue);

    // Perform the operation based on which operator was selected
    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            result = prev / current;
            break;
        default:
            return;
    }

    // Round to avoid floating point errors
    result = Math.round(result * 100000000) / 100000000;
    currentValue = result.toString();
    operator = '';
    previousValue = '';
    shouldResetDisplay = true;
    updateDisplay();
}

// Function to clear everything
function clearDisplay() {
    currentValue = '0';
    previousValue = '';
    operator = '';
    shouldResetDisplay = false;
    updateDisplay();
}

// Function to delete the last digit/character
function deleteLast() {
    if (currentValue !== '0') {
        currentValue = currentValue.slice(0, -1);
        if (currentValue === '' || currentValue === '-') {
            currentValue = '0';
        }
    }
    updateDisplay();
}
