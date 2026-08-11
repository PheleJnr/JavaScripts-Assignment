const prompt = require("prompt-sync")();

const temperature = Number(prompt("Enter Your Temperature Value: "));



let category;

if (temperature > 25) {

    category = 'Hot';
    
} else if (temperature >= 16) {

    category = 'Warm';
    
} else if (temperature >= 0) {

    category = 'Cold';
    
} else {

    category = 'Freezing';
    
}




console.log("The Category of Temperature in Celsius: " + category);











