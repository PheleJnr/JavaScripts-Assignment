const prompt = require("prompt-sync")();

const dayNumber = Number(prompt("Enter Any Day Number Of Your Choice 1 - 7: "));

let dayName;

if (dayNumber === 1) {

    dayName = 'Monday';
    
} else if (dayNumber === 2) {

    dayName = 'Tuesday';
    
} else if (dayNumber === 3) {

    dayName = 'Wednesday';
    
} else if (dayNumber === 4) {

    dayName = 'Thursday';
    
} else if (dayNumber === 5) {

    dayName = 'Friday';
    
} else if (dayNumber === 6) {

    dayName = 'Saturday';
    
} else if (dayNumber === 7) {

    dayName = 'Sunday';
    
} else {

    dayName = 'Invalid';
    
}



console.log("The Day of the week is: " + dayName);





















