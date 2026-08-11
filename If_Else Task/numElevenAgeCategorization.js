const prompt = require("prompt-sync")();

const age = Number(prompt("Enter Your Age: "));

let category;

if (age >= 60) {

    category = 'senior';
    
} else if (age >= 20) {

    category = 'adult';
    
} else if (age >= 13) {

    category = 'teen';
    
} else if (age >= 0) {

    category = 'child';
    
} else {

    category = 'invalid';  
    
}



console.log("The category of age is: " + category);






