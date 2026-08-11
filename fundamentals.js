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



const prompt = require("prompt-sync")();

const day = Number(prompt("Enter a 1-7 days of the week : "));

switch(day){

    case 1:
    
            console.log("Sunday");
            break;

    case 2:
        
            console.log("Monday");
            break;
            
    case 3:
    
            console.log("Tuesday");
            break;
            
    case 4:
    
            console.log("Wednesday");
            break;

    case 5:
    
            console.log("Thursday");
            break;

    case 6:
    
            console.log("Friday");
            break;

    case 7:
    
            console.log("Saturday");
            break;
            
    default:
    
            console.log("Don't be a Stupid User!!!'");
            break;

}
