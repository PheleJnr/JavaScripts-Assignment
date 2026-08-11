
const prompt = require("prompt-sync")();

const number = Number(prompt("Enter a Number: "));


let absoluteNumber;

if (number < 0) {

    absoluteNumber = -number;
    
} else {

    absoluteNumber = number;
    
}

let category;

if (absoluteNumber <= 9) {

    category = 'single-digit';
    
} else if (absoluteNumber <= 99) {

    category = 'double-digit';
    
} else if (absoluteNumber <= 999) {

    category = 'triple-digit';
    
} else {

    category = 'larger';
    
}


console.log("The category is: " + category);






























