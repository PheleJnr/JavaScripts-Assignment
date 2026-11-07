// const scores = [70, 85, 92];
// console.log(scores[0]);
// console.log(scores[1]);
// console.log(scores[2]);
// console.log(scores.length);
// console.log(scores[3]);


//Looping over an Array
const scores = [70,85,92];
for (let i = 0; i < scores.length; i++) {
  console.log(scores[i] + 1);
}
for (const score of scores){
  console.log(scores * 2);
}