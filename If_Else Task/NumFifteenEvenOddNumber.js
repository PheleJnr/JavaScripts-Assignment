const prompt = require("prompt-sync")();

const number = Number(prompt("Enter a number: "));



let result;


if (number % 1 !== 0) {

    result = 'invalid';
    
} else if (number % 2 === 0) {

    result = 'even';
    
} else {

    result = 'odd';
    
}


console.log("The result of number is: " + result);





