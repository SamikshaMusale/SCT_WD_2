const root = document.documentElement;
const themeBtn = document.getElementById("theme-toggle");

function setTheme(theme) {
  root.setAttribute("data-theme", theme);
  localStorage.setItem("neumo-theme", theme);
  themeBtn.textContent = theme === "light" ? "🌙" : "☀️";
}

setTheme(localStorage.getItem("neumo-theme") || "light");

themeBtn.addEventListener("click", () => {
  const current = root.getAttribute("data-theme");
  setTheme(current === "light" ? "dark" : "light");
});

/* ===== Calculator Logic (same structure as Option 3) ===== */
const resultEl = document.getElementById("result");
const expressionEl = document.getElementById("expression");
const keys = document.querySelector(".keys");

let currentValue = "0";
let previousValue = "";
let currentOperator = null;
let justCalculated = false;

function updateDisplay() {
  resultEl.textContent = currentValue;
  expressionEl.textContent =
    previousValue && currentOperator ? `${previousValue} ${currentOperator}` : "";
}

function clearAll() {
  currentValue = "0";
  previousValue = "";
  currentOperator = null;
  justCalculated = false;
  updateDisplay();
}

function deleteLast() {
  if (justCalculated) return clearAll();
  if (currentValue.length <= 1) currentValue = "0";
  else currentValue = currentValue.slice(0, -1);
  updateDisplay();
}

function inputNumber(num) {
  if (justCalculated) {
    currentValue = num;
    justCalculated = false;
  } else if (currentValue === "0") currentValue = num;
  else currentValue += num;
  updateDisplay();
}

function inputDecimal() {
  if (!currentValue.includes(".")) currentValue += ".";
  updateDisplay();
}

function chooseOperator(op) {
  if (previousValue && !justCalculated) calculate();
  previousValue = currentValue;
  currentOperator = op;
  currentValue = "0";
  justCalculated = false;
  updateDisplay();
}

function calculate() {
  if (!currentOperator) return;
  const a = parseFloat(previousValue);
  const b = parseFloat(currentValue);

  let result;
  if (currentOperator === "+") result = a + b;
  if (currentOperator === "-") result = a - b;
  if (currentOperator === "*") result = a * b;
  if (currentOperator === "/") {
    if (b === 0) {
      currentValue = "Error";
      return updateDisplay();
    }
    result = a / b;
  }

  currentValue = String(parseFloat(result.toFixed(10)));
  previousValue = "";
  currentOperator = null;
  justCalculated = true;
  updateDisplay();
}

keys.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const type = btn.dataset.type;
  const value = btn.dataset.value;

  if (type === "number") inputNumber(value);
  if (type === "decimal") inputDecimal();
  if (type === "operator") chooseOperator(value);
  if (type === "equal") calculate();
  if (type === "clear") clearAll();
  if (type === "delete") deleteLast();
});

window.addEventListener("keydown", (e) => {
  const key = e.key;
  if (/^[0-9]$/.test(key)) inputNumber(key);
  if (["+", "-", "*", "/"].includes(key)) chooseOperator(key);
  if (key === ".") inputDecimal();
  if (key === "Enter") calculate();
  if (key === "Backspace") deleteLast();
  if (key === "Escape") clearAll();
});

updateDisplay();
