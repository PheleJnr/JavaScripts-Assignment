// const {add} = require("./index");
// const {subtract} = require("./index");
//
// test("that i can add two numbers", ()=>{
//     let numberOne = 4;
//     let numberTwo = 7;
//     let result = add(numberOne, numberTwo);
//     expect(result).toBe(11);
// })
//
// test("that i can subtract two numbers", ()=>{
//     let numberOne = 9;
//     let numberTwo = 3;
//     let result = subtract(numberOne, numberTwo);
//     expect(result).toBe(6);
//
//
// })

const Calculate = require("./index");
const {add, subtract, getEvenNumbers} = Calculate();

test("that i can add two numbers", ()=>{
    let numberOne = 4;
    let numberTwo = 7;
    let result = add(numberOne, numberTwo);
    expect(result).toBe(11);
})

test("that i can subtract two numbers", ()=> {
    let numberOne = 9;
    let numberTwo = 3;
    let result = subtract(numberOne, numberTwo);
    expect(result).toBe(6);

})

test("test getEvenNumbers function returns even numbers", ()=> {
    let array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    let expected = [2, 4, 6];
    let result = getEvenNumbers(array);
    expect(result).toEqual(expected);

})

