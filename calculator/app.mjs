import { Calculator } from './calculator.mjs';

const calculator = new Calculator();
const display = document.querySelector('#display');
const expression = document.querySelector('#expression');
const operatorSymbols = { '*': '×', '/': '÷', '-': '−', '+': '+' };

function render() {
  display.textContent = calculator.display;
  expression.textContent = calculator.operator
    ? `${calculator.accumulator} ${operatorSymbols[calculator.operator]}`
    : '\u00a0';
}

function act(action, value) {
  switch (action) {
    case 'digit': calculator.digit(value); break;
    case 'decimal': calculator.decimal(); break;
    case 'operator': calculator.chooseOperator(value); break;
    case 'equals': calculator.equals(); break;
    case 'clear': calculator.clear(); break;
    case 'backspace': calculator.backspace(); break;
    case 'sign': calculator.toggleSign(); break;
    default: return;
  }
  render();
}

document.querySelector('.keys').addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (button) act(button.dataset.action, button.dataset.value);
});

document.addEventListener('keydown', (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  // Let Enter activate a focused button using its normal browser behavior.
  if (event.key === 'Enter' && event.target instanceof HTMLButtonElement) return;
  let action;
  let value;
  if (/^[0-9]$/.test(event.key)) [action, value] = ['digit', event.key];
  else if (event.key === '.') action = 'decimal';
  else if (['+', '-', '*', '/'].includes(event.key)) [action, value] = ['operator', event.key];
  else if (event.key === 'Enter' || event.key === '=') action = 'equals';
  else if (event.key === 'Escape' || event.key === 'Delete') action = 'clear';
  else if (event.key === 'Backspace') action = 'backspace';
  if (action) {
    event.preventDefault();
    act(action, value);
  }
});

render();
