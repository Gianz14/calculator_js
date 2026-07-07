function calc(){

const num1 = document.getElementById('n1');
const num2 = document.getElementById('n2');
const num3 = document.getElementById('n3');

const number1 = parseFloat(num1.value);
const number2 = parseFloat(num2.value);
const number3 = parseFloat(num3.value);

const sum = number1 + number2 + number3;

document.getElementById('ans').textContent = sum;
}
