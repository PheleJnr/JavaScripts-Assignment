const prompt = require("prompt-sync")();

const text = prompt("Enter a Text: ");


let category;


if (text.length < 5) {

    category = 'short';
    
} else if (text.length <= 10) {

    category = 'medium';
    
} else {

    category = 'long';
    
}



console.log("The length of the text is: " + category);




