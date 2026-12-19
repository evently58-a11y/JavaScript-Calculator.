// --- 1. VARIABLES ---
const display = document.getElementById('display');

let previousValue = '';     
let currentValue = '';      
let activeOperator = '';     

document.querySelector('.buttons').addEventListener('click', function (event) {

    if (!event.target.classList.contains('btn')) return;

    const clickedButtonText = event.target.innerText; 

    //  THE LOGIC (OPERATORS & TYPES)
    if (clickedButtonText === 'C') {
        previousValue = '';
        currentValue = '';
        activeOperator = '';
        display.innerText = '0';
        return;
    }

    //  clicking an Operator (+, -, *, /)
    if (event.target.classList.contains('operator')) {
        activeOperator = clickedButtonText;
        previousValue = currentValue; 
        currentValue = '';           
        return;
    }

    //   clicking  Equals "=" 
    if (clickedButtonText === '=') {

        const num1 = Number(previousValue);
        const num2 = Number(currentValue);
        let result = 0;

        
        if (activeOperator === '+') {
            result = num1 + num2;
        } else if (activeOperator === '-') {
            result = num1 - num2;
        } else if (activeOperator === '*') {
            result = num1 * num2;
        } else if (activeOperator === '/') {
            result = num1 / num2;
        }

        display.innerText = result;

        currentValue = String(result);
        previousValue = '';
        activeOperator = '';
        return;
    }

    
    if (currentValue === '0' && clickedButtonText !== '.') {
        currentValue = clickedButtonText;
    } else {
        currentValue = currentValue + clickedButtonText; 
    }

    display.innerText = currentValue;
});