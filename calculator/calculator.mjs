const operations = {
  '+': (a, b) => a + b,
  '-': (a, b) => a - b,
  '*': (a, b) => a * b,
  '/': (a, b) => b === 0 ? NaN : a / b,
};

// Limit displayed precision to avoid common floating-point artifacts.
function formatResult(value) {
  return Number.isFinite(value) ? String(Number(value.toPrecision(15))) : 'Error';
}

export class Calculator {
  constructor() {
    this.clear();
  }

  clear() {
    this.display = '0';
    this.accumulator = null;
    this.operator = null;
    this.awaitingOperand = false;
    this.justEvaluated = false;
    this.lastOperation = null;
  }

  digit(digit) {
    if (!/^[0-9]$/.test(digit)) return;
    if (this.display === 'Error') this.clear();
    if (this.awaitingOperand || this.justEvaluated) {
      this.display = digit;
      this.awaitingOperand = false;
      this.justEvaluated = false;
      this.lastOperation = null;
    } else if (this.display.replace(/[^0-9]/g, '').length < 15) {
      this.display = this.display === '0' ? digit : this.display + digit;
    }
  }

  decimal() {
    if (this.display === 'Error') this.clear();
    if (this.awaitingOperand || this.justEvaluated) {
      this.display = '0.';
      this.awaitingOperand = false;
      this.justEvaluated = false;
      this.lastOperation = null;
    } else if (!this.display.includes('.')) {
      this.display += '.';
    }
  }

  backspace() {
    if (this.display === 'Error') {
      this.clear();
    } else if (!this.awaitingOperand) {
      if (this.justEvaluated) {
        this.justEvaluated = false;
        this.lastOperation = null;
      }
      // Exponential notation is a formatted result, not an editable digit string.
      this.display = /e/i.test(this.display) ? '0' : this.display.slice(0, -1);
      if (this.display === '' || this.display === '-') this.display = '0';
    }
  }

  toggleSign() {
    if (this.display === 'Error' || this.awaitingOperand || Number(this.display) === 0) return;
    this.display = this.display.startsWith('-') ? this.display.slice(1) : '-' + this.display;
    this.justEvaluated = false;
    this.lastOperation = null;
  }

  chooseOperator(operator) {
    if (!Object.hasOwn(operations, operator) || this.display === 'Error') return;
    const current = Number(this.display);
    if (this.operator && !this.awaitingOperand) {
      this.display = formatResult(operations[this.operator](this.accumulator, current));
      if (this.display === 'Error') {
        this.operator = null;
        this.accumulator = null;
        return;
      }
    }
    this.accumulator = Number(this.display);
    this.operator = operator;
    this.awaitingOperand = true;
    this.justEvaluated = false;
    this.lastOperation = null;
  }

  equals() {
    if (this.display === 'Error') return;
    if (this.operator) {
      const operand = Number(this.display);
      this.lastOperation = { operator: this.operator, operand };
      this.display = formatResult(operations[this.operator](this.accumulator, operand));
      this.operator = null;
      this.accumulator = null;
    } else if (this.justEvaluated && this.lastOperation) {
      this.display = formatResult(operations[this.lastOperation.operator](Number(this.display), this.lastOperation.operand));
    } else {
      return;
    }
    this.awaitingOperand = false;
    this.justEvaluated = true;
    if (this.display === 'Error') this.lastOperation = null;
  }
}
