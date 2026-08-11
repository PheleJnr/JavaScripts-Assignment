const prompt = require("prompt-sync")();

const numberOne = prompt("Enter First Number: ");

const numberTwo = prompt("Enter Second Number: ");

const numberThree = prompt("Enter Third Number: ");


let largest;

if (numberOne >= numberTwo && numberOne >= numberThree) {

    largest = numberOne;
    
} else if (numberTwo >= numberOne && numberTwo >= numberThree) {

    largest = numberTwo;
    
} else {

    largest = numberThree;
    
}



console.log("The Largest Number is: " + largest);













