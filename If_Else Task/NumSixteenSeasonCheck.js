const prompt = require("prompt-sync")();

const month = Number(prompt("Enter Your Month Number: "));


let season;


if (month === 12 || month === 1 || month === 2) {

    season = 'Winter';
    
} else if (month >= 3 && month <= 5) {

    season = 'Spring';
    
} else if (month >= 6 && month <= 8) {

    season = 'Summer';
    
} else if (month >= 9 && month <= 11) {

    season = 'Fall';
    
} else {

    season = 'Invalid';
    
}


console.log("We are in the: " + season + " season");





























