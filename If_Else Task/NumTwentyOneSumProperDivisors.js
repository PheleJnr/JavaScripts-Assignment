const prompt = require("prompt-sync")();

let number = Number(prompt("Enter a number: "));


let sum = 0;

for (let count = 1; count < number; count++) { 
         
    if (number % count === 0) {
    
        sum += count;
    }
}

let result;

if (sum === number) {

    result = 'perfect';
    
} else if (sum < number) {

    result = 'deficient';
    
} else {

    result = 'abundant';
}

console.log("The result is: " + result);




