// Selecting all .btn classes
const allButtonsElm = document.querySelectorAll(".btn");

let strToDisplay = "";
const displayElm = document.querySelector(".display");

const operators = ["+", "-", "/", "%", "*"];

let lastOperator = "";

const buttonAction = (value) => {
  console.log(value);

  if (value === "AC") {
    strToDisplay = "";
    return display(strToDisplay);
  }

  if (value === "C") {
    strToDisplay = strToDisplay.slice(0, -1);
    return display(strToDisplay);
  }

  if (value === "=") {
    lastOperator = "";
    // Getting the last character
    const lastChar = strToDisplay[strToDisplay.length - 1];

    // Checking the last character
    if (operators.includes(lastChar)) {
      strToDisplay = strToDisplay.slice(0, -1);
    }

    return displayTotal();
  }

  if (operators.includes(value)) {
    lastOperator = value;
    const lastChar = strToDisplay[strToDisplay.length - 1];
    if (operators.includes(lastChar)) {
      strToDisplay = strToDisplay.slice(0, -1);
    }
  }

  // Handle multiple dots

  if (value === ".") {
    const lastOperatorIndex = strToDisplay.lastIndexOf(lastOperator);
    const lastNumberSet = strToDisplay.slice(lastOperatorIndex);

    if (lastNumberSet.includes(".")) {
      return;
    }

    if (!lastOperator && strToDisplay.includes(".")) {
      return;
    }
  }

  strToDisplay += value;
  display(strToDisplay);
};

// Looping through elements with .btn classes
allButtonsElm.forEach((btn) => {
  //Adding event listener in elements
  btn.addEventListener("click", () => {
    const value = btn.innerText;
    buttonAction(value);
  });
});

// Updating the display area in the calculator
const display = (str) => {
  displayElm.innerText = str || "0.0";
};

// Calculate total

const displayTotal = () => {
  const total = eval(strToDisplay);
  strToDisplay = total.toString();

  display(strToDisplay);
};
