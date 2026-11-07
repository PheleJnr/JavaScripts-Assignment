// function declaration(){}
// function expression(){}
// Arrow function
// nested function
// function return as object
// Callback function: the most important function



// function Expression:
let greeting = function(){
  console.log("Good morning");

}

greeting();

// function declaration:

function sayGreeting(){
  console.log("Greeting");
}

sayGreeting();

// nested function:
function main(params){
  function subFunctionOne(params){

  }
  function subFunctionTwo(params){

  }
  function subFunctionThree(params){

  }
  return {
    subFunctionOne,
    subFunctionTwo,
    subFunctionThree,
  }
}