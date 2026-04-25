const display = document.getElementById('display');
const buttons = document.querySelector('.buttons');

let currentInput = "";

buttons.addEventListener('click', (e) => {
    // Check if the clicked element is a button
    if (!e.target.matches('button')) return;

    const value = e.target.dataset.value;

    if (value === "AC") {
        currentInput = "";
        display.value = "";
    } 
    else if (value === "DEL") {
        currentInput = currentInput.slice(0, -1);
        display.value = currentInput;
    } 
    else if (value === "=") {
        try {
            // Using Function() constructor instead of eval() for slightly better security
            currentInput = new Function('return ' + currentInput)();
            display.value = currentInput;
            currentInput = currentInput.toString();
        } catch {
            display.value = "Error";
            currentInput = "";
        }
    } 
    else {
        // Append the value to the string and show in display
        currentInput += value;
        display.value = currentInput;
    }
});