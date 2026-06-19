let currentDisplay = "";

const display = document.getElementById("display");

function updateDisplay() {
  display.value = currentDisplay;
}

function appendValue(value) {
  currentDisplay += value;
  updateDisplay();
}

function clearDisplay() {
  currentDisplay = "";
  updateDisplay();
}

function deleteLast() {
  currentDisplay = currentDisplay.slice(0, -1);
  updateDisplay();
}

function calculate() {
  try {
    let result = eval(currentDisplay);

    currentDisplay = result.toString();

    updateDisplay();
  } catch {
    display.value = "Error";

    currentDisplay = "";
  }
}

/* Theme Toggle */

function toggleTheme() {
  document.body.classList.toggle("dark");
}

/* Keyboard Support */

document.addEventListener("keydown", function (event) {
  const key = event.key;

  if (!isNaN(key) || "+-*/.%".includes(key)) {
    appendValue(key);
  }

  if (key === "Enter") {
    calculate();
  }

  if (key === "Backspace") {
    deleteLast();
  }

  if (key === "Escape") {
    clearDisplay();
  }
});
