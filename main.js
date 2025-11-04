// Отримуємо елементи DOM
const display = document.getElementById('result');
const buttons = document.querySelectorAll('.buttons button');

// Змінні стану калькулятора
let currentValue = '0';
let previousValue = null;
let operator = null;
let waitingForNewValue = false;

// Оновлення дисплея
function updateDisplay() {
    display.value = currentValue;
}

// Обробка введення чисел
function inputNumber(num) {
    if (waitingForNewValue) {
        currentValue = num;
        waitingForNewValue = false;
    } else {
        currentValue = currentValue === '0' ? num : currentValue + num;
    }
    updateDisplay();
}

// Обробка введення десяткової коми
function inputDecimal() {
    if (waitingForNewValue) {
        currentValue = '0.';
        waitingForNewValue = false;
    } else if (!currentValue.includes('.')) {
        currentValue += '.';
    }
    updateDisplay();
}

// Обробка операторів
function handleOperator(nextOperator) {
    const inputValue = parseFloat(currentValue);

    if (previousValue === null) {
        previousValue = inputValue;
    } else if (operator) {
        const result = calculate(previousValue, inputValue, operator);
        currentValue = String(result);
        previousValue = result;
        updateDisplay();
    }

    waitingForNewValue = true;
    operator = nextOperator;
}

// Виконання обчислень
function calculate(first, second, op) {
    switch (op) {
        case '+':
            return first + second;
        case '-':
            return first - second;
        case '*':
            return first * second;
        case '/':
            return second !== 0 ? first / second : 0;
        default:
            return second;
    }
}

// Обробка кнопки "="
function handleEquals() {
    const inputValue = parseFloat(currentValue);

    if (operator && previousValue !== null) {
        const result = calculate(previousValue, inputValue, operator);
        currentValue = String(result);
        previousValue = null;
        operator = null;
        waitingForNewValue = true;
        updateDisplay();
    }
}

// Очищення калькулятора
function clearCalculator() {
    currentValue = '0';
    previousValue = null;
    operator = null;
    waitingForNewValue = false;
    updateDisplay();
}

// Додавання обробників подій до кнопок
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.getAttribute('data-value');

        // Перевірка типу кнопки
        if (!isNaN(value)) {
            // Числова кнопка
            inputNumber(value);
        } else if (value === '.') {
            // Десяткова кома
            inputDecimal();
        } else if (value === 'C') {
            // Очищення
            clearCalculator();
        } else if (value === '=') {
            // Обчислення результату
            handleEquals();
        } else {
            // Оператори (+, -, *, /)
            handleOperator(value);
        }
    });
});

// Ініціалізація дисплея
updateDisplay();