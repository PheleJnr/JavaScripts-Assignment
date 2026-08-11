const prompt = require("prompt-sync")();

const year = prompt("Enter the Year of your choice: ");


let isLeapYear;

if (year % 4 !== 0) {

    isLeapYear = false;   
                  
} else if (year % 100 !== 0) {

    isLeapYear = true;  
                    
} else if (year % 400 === 0) {

    isLeapYear = true;   
                   
} else {

    isLeapYear = false; 
                    
}

console.log(isLeapYear);




