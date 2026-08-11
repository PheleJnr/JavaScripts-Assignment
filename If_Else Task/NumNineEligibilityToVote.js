const prompt = require("prompt-sync")();

const age = Number(prompt("Enter Your Age: "));

let hasVoterID = true;

let isCitizen = true;


let isEligible;


if (age >= 18 && hasVoterID && isCitizen) {

    isEligible = true;
    
} else {

    isEligible = false;
    
}


console.log("Is the user allowed to vote (True or False)): " + isEligible);
















