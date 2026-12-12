const display = document.getElementById("display");

const clear = document.getElementById("clear");
const signChange = document.getElementById("sign-change");
const modulus = document.getElementById("modulus");

const divide = document.getElementById("divide");
const multiply = document.getElementById("multiply");
const subtract = document.getElementById("subtract");
const add = document.getElementById("add");

const seven = document.getElementById("seven");
const eight = document.getElementById("eight");
const nine = document.getElementById("nine");

const four = document.getElementById("four");
const five = document.getElementById("five");
const six = document.getElementById("six");

const one = document.getElementById("one");
const two = document.getElementById("two");
const three = document.getElementById("three");

const zero = document.getElementById("zero");
const decimal = document.getElementById("decimal");
const equals = document.getElementById("equals");

let value = "";
let prevValue = 0;
let operator = "";

const displayValue = (a) => {
  a.addEventListener("click", () => {
    if (a === decimal && value.includes(".")) {
      return;
    }
    if (value === "0" && a !== decimal) {
      value = a.innerText;
    } else {
      value += a.innerText;
    }

    display.innerText = value;
  });
};

displayValue(one);
displayValue(two);
displayValue(three);
displayValue(four);
displayValue(five);
displayValue(six);
displayValue(seven);
displayValue(eight);
displayValue(nine);
displayValue(zero);
displayValue(decimal);

function selectOperator(a) {
  a.addEventListener("click", () => {
    if (value === "") {
      return;
    }
    prevValue = Number(value) || 0;
    operator = a.innerText;
    value = "";
  });
}

selectOperator(add);
selectOperator(subtract);
selectOperator(multiply);
selectOperator(divide);
selectOperator(modulus);

const performResult = () => {
  let result;
  if (operator === "") {
    return;
  }
  if (operator === "+") {
    result = prevValue + Number(value);
  } else if (operator === "-") {
    result = prevValue - Number(value);
  } else if (operator === "*") {
    result = prevValue * Number(value);
  } else if (operator === "/") {
    if (Number(value) === 0) {
      display.innerText = "Error";
      return;
    }
    result = prevValue / Number(value);
  } else if (operator === "%") {
    result = prevValue % Number(value);
  }

  value = String(Number(result.toFixed(2)));
  display.innerText = value;
};

equals.addEventListener("click", performResult);

const clearDisplay = () => {
  value = "";
  prevValue = 0;
  operator = "";
  display.innerText = "0";
};

clear.addEventListener("click", clearDisplay);

const changeSign = () => {
  if (value == "") {
    return;
  }
  value = String(Number(value) * -1);
  display.innerText = value;
};

signChange.addEventListener("click", changeSign);
