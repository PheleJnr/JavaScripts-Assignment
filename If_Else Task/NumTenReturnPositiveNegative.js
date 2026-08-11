const prompt = require("prompt-sync")();

const numberOne = Number(prompt("Enter First Number: "));

const numberTwo = Number(prompt("Enter Second Number: "));


let sum = numberOne + numberTwo;

let result;

if (sum > 0) {

    result = 'positive';
    
} else if (sum < 0) {

    result = 'negative';
    
} else {

    result = 'zero';
    
}



console.log("The result is: " + result);




