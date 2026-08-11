const prompt = require("prompt-sync")();

const lengthOne = prompt("Enter First Length: ");

const lengthTwo = prompt("Enter Second Length: ");

const lengthThree = prompt("Enter Third Length: ");



let triangleType;

if (lengthOne === lengthTwo && lengthTwo === lengthThree && lengthOne === lengthThree) {

    triangleType = 'Equilateral';
    
} else if (lengthOne === lengthTwo || lengthTwo === lengthThree || lengthOne === lengthThree) {

    triangleType = 'Isosceles';
    
} else {

    triangleType = 'Scalene';
    
}

console.log("The Type of Triangle is: " + triangleType);







