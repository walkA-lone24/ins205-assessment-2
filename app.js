const display = document.getElementById('display');
const history = document.getElementById('history');
const keys = document.querySelectorAll('.key');

let currentValue = '0';
let previousValue = null;
let pendingOperator = null;
let justEvaluated = false;

const OPERATOR_SYMBOLS = {
  add: '+',
  subtract: '\u2212',
  multiply: '\u00d7',
  divide: '\u00f7'
};

function updateDisplay() {
  display.textContent = formatForDisplay(currentValue);
}

function formatForDisplay(value) {
  // Avoid absurdly long numbers overflowing the screen
  if (value.length > 12) {
    const num = parseFloat(value);
    return num.toExponential(5);
  }
  return value;
}

function updateHistory() {
  if (previousValue !== null && pendingOperator) {
    history.textContent = `${previousValue} ${OPERATOR_SYMBOLS[pendingOperator]}`;
  } else {
    history.textContent = '';
  }
}

function inputDigit(digit) {
  if (justEvaluated) {
    currentValue = digit;
    justEvaluated = false;
  } else {
    currentValue = currentValue === '0' ? digit : currentValue + digit;
  }
  updateDisplay();
}

function inputDecimal() {
  if (justEvaluated) {
    currentValue = '0.';
    justEvaluated = false;
    updateDisplay();
    return;
  }
  if (!currentValue.includes('.')) {
    currentValue += '.';
    updateDisplay();
  }
}

function clearAll() {
  currentValue = '0';
  previousValue = null;
  pendingOperator = null;
  justEvaluated = false;
  updateDisplay();
  updateHistory();
}

function toggleSign() {
  if (currentValue === '0') return;
  currentValue = currentValue.startsWith('-')
    ? currentValue.slice(1)
    : '-' + currentValue;
  updateDisplay();
}

function applyPercent() {
  currentValue = String(parseFloat(currentValue) / 100);
  updateDisplay();
}

function compute(a, b, operator) {
  switch (operator) {
    case 'add': return a + b;
    case 'subtract': return a - b;
    case 'multiply': return a * b;
    case 'divide': return b === 0 ? NaN : a / b;
    default: return b;
  }
}

function setOperator(operator) {
  const inputValue = parseFloat(currentValue);

  if (pendingOperator && previousValue !== null && !justEvaluated) {
    const result = compute(previousValue, inputValue, pendingOperator);
    previousValue = result;
    currentValue = formatResult(result);
  } else {
    previousValue = inputValue;
  }

  pendingOperator = operator;
  justEvaluated = true; // next digit press should start a fresh number
  updateDisplay();
  updateHistory();
}

function formatResult(num) {
  if (Number.isNaN(num)) return 'Error';
  if (!Number.isFinite(num)) return 'Error';
  // trim floating point noise
  const rounded = Math.round(num * 1e10) / 1e10;
  return String(rounded);
}

function evaluate() {
  if (pendingOperator === null || previousValue === null) return;

  const inputValue = parseFloat(currentValue);
  const result = compute(previousValue, inputValue, pendingOperator);

  currentValue = formatResult(result);
  previousValue = null;
  pendingOperator = null;
  justEvaluated = true;

  updateDisplay();
  updateHistory();
}

// ------------------------------------------------------------
// Click handling
// ------------------------------------------------------------
keys.forEach(key => {
  key.addEventListener('click', () => {
    const digit = key.dataset.num;
    const action = key.dataset.action;

    if (digit !== undefined) {
      inputDigit(digit);
      return;
    }

    switch (action) {
      case 'clear': clearAll(); break;
      case 'sign': toggleSign(); break;
      case 'percent': applyPercent(); break;
      case 'decimal': inputDecimal(); break;
      case 'equals': evaluate(); break;
      case 'add':
      case 'subtract':
      case 'multiply':
      case 'divide':
        setOperator(action);
        break;
    }
  });
});

// ------------------------------------------------------------
// Keyboard support
// ------------------------------------------------------------
const KEY_MAP = {
  '+': 'add',
  '-': 'subtract',
  '*': 'multiply',
  '/': 'divide',
  'Enter': 'equals',
  '=': 'equals',
  'Escape': 'clear',
  '%': 'percent'
};

document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') {
    inputDigit(e.key);
    return;
  }
  if (e.key === '.') {
    inputDecimal();
    return;
  }
  const action = KEY_MAP[e.key];
  if (!action) return;

  e.preventDefault();
  if (action === 'clear') clearAll();
  else if (action === 'equals') evaluate();
  else if (action === 'percent') applyPercent();
  else setOperator(action);
});

updateDisplay();
