import test from 'node:test';
import assert from 'node:assert/strict';
import { Calculator } from './calculator.mjs';

function enter(calculator, value) {
  for (const character of value) {
    if (character === '.') calculator.decimal();
    else calculator.digit(character);
  }
}

test('performs each arithmetic operation and chains results', () => {
  for (const [operator, expected] of [['+', '12'], ['-', '6'], ['*', '27'], ['/', '3']]) {
    const calculator = new Calculator();
    enter(calculator, '9');
    calculator.chooseOperator(operator);
    enter(calculator, '3');
    calculator.equals();
    assert.equal(calculator.display, expected);
  }
  const calculator = new Calculator();
  enter(calculator, '2');
  calculator.chooseOperator('+');
  enter(calculator, '3');
  calculator.chooseOperator('*');
  enter(calculator, '4');
  calculator.equals();
  assert.equal(calculator.display, '20');
});

test('handles decimal input and rounds floating point artifacts', () => {
  const calculator = new Calculator();
  enter(calculator, '0.1');
  calculator.decimal();
  calculator.chooseOperator('+');
  enter(calculator, '0.2');
  calculator.equals();
  assert.equal(calculator.display, '0.3');
  enter(calculator, '4');
  assert.equal(calculator.display, '4');
});

test('replaces a pending operator and repeats equals', () => {
  const calculator = new Calculator();
  enter(calculator, '8');
  calculator.chooseOperator('+');
  calculator.chooseOperator('-');
  enter(calculator, '2');
  calculator.equals();
  calculator.equals();
  assert.equal(calculator.display, '4');
});

test('reports division by zero and recovers on new input or clear', () => {
  const calculator = new Calculator();
  enter(calculator, '5');
  calculator.chooseOperator('/');
  enter(calculator, '0');
  calculator.equals();
  assert.equal(calculator.display, 'Error');
  enter(calculator, '7');
  assert.equal(calculator.display, '7');
  calculator.clear();
  assert.equal(calculator.display, '0');
});

test('supports sign changes, backspace and limits input length', () => {
  const calculator = new Calculator();
  enter(calculator, '123');
  calculator.toggleSign();
  calculator.backspace();
  assert.equal(calculator.display, '-12');
  calculator.clear();
  enter(calculator, '1234567890123456');
  assert.equal(calculator.display, '123456789012345');
});

test('backspace safely resets an exponential result', () => {
  const calculator = new Calculator();
  enter(calculator, '1');
  calculator.chooseOperator('/');
  enter(calculator, '10000000');
  calculator.equals();
  assert.equal(calculator.display, '1e-7');
  calculator.backspace();
  assert.equal(calculator.display, '0');
});
