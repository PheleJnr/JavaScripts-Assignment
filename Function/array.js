// let items = [1,2,3,4,5]; //literal method
//
// // itens.push();
// // items.push();
// console.log(items.shift());
// console.log(items);
// console.log(items.unshift(9));
// console.log(items);

// push function: is basically the function used to put to the back of an array


// objects

const student = {
    name : "Young Jonn",
    age : 20,
    gender : "male",
    hobbies : ["reading", "swimming", "cycling", "sleeping", ["playing", "skipping", "running"]],
    isBlack : true
}

student.name = "Yooda";
console.log(student.hobbies[2]);
console.log(student.hobbies[4][2]);


//ForEach, Map, Filter

let array = [1,2,3,4,5,6];

let result = array.map((number)=>(number * number));
console.log(result);

let result1 = array.map(number=> number * number);
console.log(result1);

let result2 = array.filter((number)=>(number % 2 == 0));
console.log(result2);



