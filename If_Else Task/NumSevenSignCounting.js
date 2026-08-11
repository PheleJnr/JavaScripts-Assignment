const prompt = require("prompt-sync")();

const numberOne = Number(prompt("Enter First Number: "));

const numberTwo = Number(prompt("Enter Second Number: "));

const numberThree = Number(prompt("Enter Third Number: "));


let negativeCount = 0;

let sign;

if (numberOne === 0 || numberTwo === 0 || numberThree === 0) {

    sign = '0';   
    
} else {

    if (numberOne < 0) {
    
        negativeCount++;
        
    }
    
    if (numberTwo < 0) {
    
        negativeCount++;
        
    }
    
    if (numberThree < 0) {
    
        negativeCount++;
        
    }
    

    if (negativeCount % 2 === 0) {
        sign = '+';
        
    } else {
    
        sign = '-';
        
    }
    
}



console.log("The sign is: " + sign);















