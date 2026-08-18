//var;
//let;
//const;


//var number = 2;
//
//console.log("first number: ", number);
//
//var number = 4;
//
//console.log("second number: ", number);
//



//you cannot declare number again with let
//
//let number = 2;
//
//console.log("first number: ", number);
//
//let number = 4;
//
//console.log("second number: ", number);
//



//you can only reassigned using let within a file
//
//let number = 2;
//
//console.log("first number: ", number);
//
//number = 4;
//
//console.log("second number: ", number);
//



// you cannot declare another number again with let 

//const number = 2;
//
//console.log("first number: ", number);
//
//const number = 4;
//
//console.log("second number: ", number);
//


//you cannot reassigned also using const 
//
//const number = 2;
//
//console.log("first number: ", number);
//
//number = 4;
//
//console.log("second number: ", number);
//





//when it shows you an undefined data type 
//
//let number;
//
//console.log("first number: ", number);
//
//number = 4;
//
//console.log("second number: ", number);
//




//when it shows you an null data type 

//let number = null;
//
//console.log("first number: ", number);
//
//number = 4;
//
//console.log("second number: ", number);
//



// it is saying not a number\

//console.log("NaN" == NaN);
//
//console.log("NaN" === NaN);
//









//Data Types 
//
// Symbol is a primitive data type in Javascript 
//1. Primitive Data Types
//2. Objects and Functions


 
//Types of Data types in javascript under primitive Types

//1. Boolean
//2. Number
//3. Null
//4. Undefined
//5. String
//



//Types that fall under Objects 

//1. Objects
//2. Date
//3. Array
//
//












//Mdn_  javascript docs 


//
//const id1 = Symbol("User"");
//const id2 = Symbol("User");
//
//console.log (id1 == id2);
//



//npm init -y;
//
//npm install prompt-sync;



//single statement: if Statement

//const prompt = require("prompt-sync")();
//
//const input = prompt("Enter your name: ");
//
//
//let age = 17;
//
//if (age > 18){
//
//    console.log("celebrate");
//    
//}else{
//
//    console.log("Do nothing");
//
//}





//
//const prompt = require("prompt-sync")();
//
//const input = prompt("Enter your age: ");
//
//
//let age = 17;
//
//if (age > 18){
//
//    console.log("celebrate");
//    
//}else if(age <= 0){
//
//    console.log("oga, get sense and type a positive number");
//
//}else{
//
//    console.log("Do nothing");
//
//}
//



//const prompt = require("prompt-sync")();
//
//const day = Number(prompt("Enter a 1-7 days of the week : "));
//
//switch(day){
//
//    case 1:
//    
//            console.log("Sunday");
//            break;
//
//    case 2:
//        
//            console.log("Monday");
//            break;
//            
//    case 3:
//    
//            console.log("Tuesday");
//            break;
//            
//    case 4:
//    
//            console.log("Wednesday");
//            break;
//
//    case 5:
//    
//            console.log("Thursday");
//            break;
//
//    case 6:
//    
//            console.log("Friday");
//            break;
//
//    case 7:
//    
//            console.log("Saturday");
//            break;
//            
//    default:
//    
//            console.log("Don't be a Stupid User!!!'");
//            break;
//
//}





//11th August, 2026


//Introduction to Loops in Java

//WHILE LOOPS

//
//let count = 0;
//
//while (count < 20){
//
//    console.log(count);
//    process.stdout.write(" " + count);
//    process.stdout.write(`${count}`);
//    count++;
//}
//



//DO WHILE LOOPS

//let count = 1;
//
//do{
//    
//    console.log(count);
//    count++;
//    
//}while (count <= 20) 
//


//FOR LOOPS

//for (let number = 0; number < 10; number++){
//
//    console.log(number);
//    
//}


//when do we often use the for in and for off: it is always when we are dealing with objects 

//for off Loops

//let numbers = [2, 3, 4, 5, 6, 7];
//
//for (let number of numbers){
//
//    console.log(number);
//}

//const numbers = [2, 3, 4, 5, 6, 7];
//
//for (const number of numbers){
//
//    console.log(number);
//}
//

//const numbers = [2, 3, 4, 5, 6, 7];
//
//for (let index in numbers){
//
//    console.log("index: ", index);
//    console.log("value: ", numbers[index]);
//}
//


//NESTED FOR LOOPS

//for (let row = 1; row < 6; row++){
//
//    for(let column = 0; column < row; column++){
//        
//        process.stdout.write("*");
//        
//    }
//    console.log(" ");
//        
//
//}
//


//printing a left descending triangle


//for (let row = 0; row < 6; row++){
//
//    for (space = 0; space < row; space++){
//        process.stdout.write(" ")    
//    }
//
//    for(let column = 6; column > row; column--){
//        
//        process.stdout.write("*");
//        
//    }
//    
//    console.log(" ");    
//
//}



//Printing Diamond star


//let number = 7;
//
//for (let row = 1; row <= number; row++) {
//
//    for (let space = 1; space <= number - row; space++) {
//    
//        process.stdout.write(" ");
//    }
//    for (let column = 1; column <= 2 * row - 1; column++) {
//    
//        process.stdout.write("*");
//    }
//    console.log(" ");
//}
//
//for (let row = 1; row <= number - 1; row++) {
//
//    for (let space = 1; space <= row; space++) {
//    
//        process.stdout.write(" ");
//    }
//    for (let column = 1; column <= 2 * (number-row) - 1; column++) {
//    
//        process.stdout.write("*");
//    }
//    console.log (" ");
//}
//




//Functions
//
//Functions declaration
//

//function getName() {
//    console.log("Chinedu");
//    
//}
//
//getName();
//


//function getName() {
//   let name = "Chinedu";
//   return name;
//    
//}
//
//console.log(getName());
//


//let name = "Chinedu";
//
//function getName() {
//   
//   return name;
//    
//}
//
//console.log(getName());



//function declaration
//
//console.log(getName());
//
//function getName() {
//
//   let name = "Chinedu";
//   return name;
//    
//}
//

//function expression

//let numberOne = 4;
//let numberTwo = 6;
//
//const add = function(){
//
//    let sum = numberOne + numberTwo;
//    return sum;
//    
//}
//
//console.log(add());
//
//

//const numbers = [1,2,3,4,5,6];
//
//for(let number of numbers){
//
//    if (number % 2 == 0){
//        console.log(number);
//        
//    }
//    
//}
//
//
//function getEvenNumber(array){
//    
//    let newArray = [];
//    
//    for (let number of array){
//    
//        if (number % 2 == 0){
//        
//            newArray.push(number);
//           
//        }
//        
//    
//    }
//
//    return newArray;
//}
//
//
//console.log (getEvenNumber(numbers));
//
//


//function calculate(outerNumber) {
//
//    function add(){
//    
//        let innerNumber = 3;
//        
//        return innerNumber + outerNumber;
//    
//    }
//    return add();
//
//}
//
//console.log(calculate(4))
//
//













































