const prompt = require("prompt-sync")();

const numberOne = Number(prompt("Enter First Number: "));

const numberTwo = Number(prompt("Enter Second Number: "));


let result;

if (numberOne < numberTwo) {

    result = 'increasing';
    
} else if (numberOne > numberTwo) {

    result = 'decreasing';
    
} else {

    result = 'equal';
    
}



console.log("The Number is: " + result);









