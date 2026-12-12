let num1 = +prompt("enter number1");
let op = prompt("enter operator");
let num2 = +prompt("enter number2");

if (op == "+") alert(`${num1} + ${num2}= ${num1 + num2}`);
else if (op == "-") alert(`${num1} - ${num2}= ${num1 - num2}`);
else if (op == "*") alert(`${num1} * ${num2}= ${num1 * num2}`);
else if (op == "/" && num2 != 0) alert(`${num1} / ${num2}= ${num1 / num2}`);
else if(op == "/" && num2 == 0) alert("can't devide by zero");
