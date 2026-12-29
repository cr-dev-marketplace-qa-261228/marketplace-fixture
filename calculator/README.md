<!-- coderabbit-ai-generated:v1 -->

# Calculator

A standalone browser calculator for basic arithmetic. Operations are evaluated as they are entered; equals can be pressed again to repeat the last operation.

From the repository root, start a local static server:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/calculator/`. Use the buttons or the keyboard: digits, decimal point, `+`, `-`, `*`, `/`, Enter or `=`, Backspace, and Escape or Delete to clear.

Run the arithmetic tests with `node --test calculator/calculator.test.mjs`.
