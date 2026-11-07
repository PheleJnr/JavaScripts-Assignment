// function range(first, last) {
//   let result = [];
//
//   for (let count = first; count <= last; count++) {
//     result.push(count);
//
//   }
//   return result;
// }
//
// console.log(range(1, 5));
//
// function sum(first, last){
//   let sum = 0;
//   for (let count = first; count <= last; count++) {
//     sum += count;
//
//   }
//   return sum;
// }
//
//
// console.log(sum(1,10));
//
//
//
// function reverse(array) {
//   let result = [];
//   for (let count = array.length - 1; count >= 0; count--) {
//     result.push(array[count]);
//   }
//   return result;
// }
//
// let array = [1, 2, 3];
// console.log(reverse(array));
//
//
// function reverseArray(array) {
//   let length = array.length;
//
//   for (let leftIndex = 0; leftIndex < length / 2; leftIndex++) {
//     let rightIndex = length - 1 - leftIndex;
//
//     let temp = array[leftIndex];
//     array[leftIndex] = array[rightIndex];
//     array[rightIndex] = temp;
//   }
//
//   return array;function highestScorers(students){
//   const newArray = [];
//   for (let student of students){
//     if (student.score >= 80){
//       newArray.push(student);
//     }
//   }
//   return newArray;
// }

const scores = [
  {name: "Ayobami", score: 87},
  {name: "Samuel", score: 60},
  {name: "Joshua", score: 95},
  {name: "Julius", score: 77},
]

console.log(highestScorers(scores));
// }
//
// array = [1, 2, 3, 4, 5, 6]
// console.log(reverseArray(array));


//second Exercise (1):

// function deepEqual(a, b) {
//   return a = JSON.stringify(a) === JSON.stringify(b);
// }
//
// const object1 = { a: 1, b: 2 };
// const object2 = { a: 1, b: 2 };
// const object3 = { a: 1, b: 2, c: 3};
// console.log(deepEqual(object1, object2));
// console.log(deepEqual(object1, object3));


// Second Exercise (2):

// function highestScorers(students){
//   const newArray = [];
//   for (let student of students){
//     if (student.score >= 80){
//       newArray.push(student);
//     }
//   }
//   return newArray;
// }
//
// const scores = [
//   {name: "Ayobami", score: 87},
//   {name: "Samuel", score: 60},
//   {name: "Joshua", score: 95},
//   {name: "Julius", score: 77},
// ]
//
// console.log(highestScorers(scores));

// second Exercise (3):