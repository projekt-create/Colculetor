const Numbera = document.querySelector('#numbera');
const Numberb = document.querySelector('#numberb');
const plus = document.querySelector('#plus');
const minus = document.querySelector('#minus');
const divide = document.querySelector('#divide');
const multiply = document.querySelector('#multiply');
const pifagor = document.querySelector('#pifagor');
const percent = document.querySelector('#percent');
const result = document.querySelector('#result');
const clear = document.querySelector('#clear');
const sign = document.querySelector('#sign');


plus.addEventListener('click', () => {
    const a = parseFloat(Numbera.value);
    const b = parseFloat(Numberb.value);
    const sum = a + b;
    sign.textContent = '+';
    result.textContent ='= '+ sum;
});

minus.addEventListener('click', () => {
    const a = parseFloat(Numbera.value);
    const b = parseFloat(Numberb.value);
    const sum = a - b;
    sign.textContent = '-';
    result.textContent ='= '+ sum;
});

divide.addEventListener('click', () => {
    const a = parseFloat(Numbera.value);
    const b = parseFloat(Numberb.value);
    const sum = a / b;
    sign.textContent = '/';
    result.textContent ='= '+ sum.toFixed(2);
});

multiply.addEventListener('click', () => {
    const a = parseFloat(Numbera.value);
    const b = parseFloat(Numberb.value);
    const sum = a * b;
    sign.textContent = '*';
    result.textContent ='= '+ sum;
});

pifagor.addEventListener('click', () => {
    const a = parseFloat(Numbera.value);
    const b = parseFloat(Numberb.value);
    const sum = Math.pow(a, 2) + Math.pow(b, 2);
    sign.textContent = '²';
    result.textContent ='= '+ sum;
});

percent.addEventListener('click', () => {
    const a = parseFloat(Numbera.value);
    const b = parseFloat(Numberb.value);
    const sum = (a / 100) * b;
    sign.textContent = '%';
    result.textContent ='= '+ sum;
});

clear.addEventListener('click', () => {
    Numbera.value = '';
    Numberb.value = '';
    sign.textContent = '?';
    result.textContent = '= ?';
});
