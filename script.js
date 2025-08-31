const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
const equals = document.getElementById('equals');
const clear = document.getElementById('clear');

let currentInput = "";

// Append value on button click
buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.getAttribute('data-value');
    if (value) {
      currentInput += value;
      display.value = currentInput;
    }
  });
});

// Clear display
clear.addEventListener('click', () => {
  currentInput = "";
  display.value = "";
});

// Evaluate expression
equals.addEventListener('click', () => {
  try {
    // Avoid malicious code by replacing unsupported characters
    if (/[^0-9+\-*/.]/.test(currentInput)) throw new Error("Invalid Input");
    currentInput = eval(currentInput).toString();
    display.value = currentInput;
  } catch (error) {
    display.value = "Error";
    currentInput = "";
  }
});

// Keyboard input handling
document.addEventListener('keydown', (e) => {
  if ((e.key >= '0' && e.key <= '9') || ['+', '-', '*', '/', '.'].includes(e.key)) {
    currentInput += e.key;
    display.value = currentInput;
  } else if (e.key === 'Enter') {
    try {
      if (/[^0-9+\-*/.]/.test(currentInput)) throw new Error("Invalid Input");
      currentInput = eval(currentInput).toString();
      display.value = currentInput;
    } catch {
      display.value = "Error";
      currentInput = "";
    }
  } else if (e.key === 'Backspace') {
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput;
  } else if (e.key.toLowerCase() === 'c') {
    currentInput = "";
    display.value = "";
  }
});
