const prompt = require("prompt-sync")();

let grade = prompt("Enter a grade letter (A-F): ");

let result;

if (grade === "A" || grade === "B" || grade === "C" || grade === "D") {

    result = 'Pass';
    
} else if (grade === "F") {

    result = 'Fail';
    
} else {

    result = 'Invalid';
    
}

console.log("Your Grade Result Remark is: " + result);




