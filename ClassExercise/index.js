//Question One

// const students = {
//     name : "John Doe",
//     age : 22,
//     courses : ["Math", "Physics", "Computer Science"],
//     address : {
//         city : "New York",
//         zip : 100001,
//     }
// }
//
// console.log(students.name);
// console.log(students.courses[1]);
// console.log(students.address.zip);



//Question Two

// const students = {
//     name : "John Doe",
//     age : 22,
//     courses : ["Math", "Physics", "Computer Science"],
//     address : {
//         city : "New York",
//         zip : 100001,
//     }
// }
// students.age = 23;
// students.GPA = 3.8;
// students.getDetails = ()=>{
//     return students.name + " is " + students.age + " years old and has a GPA of " + students.GPA;
// }
//
// console.log(students.name);
// console.log(students.courses[1]);
// console.log(students.address.zip);
// console.log(students.getDetails());


//Question Three

// const bankAccount = {
//     owner : "Alice",
//     balance : 500,
//     deposit(amount){
//         balance += amount;
//     },
//     withdraw(amount){
//         balance -= amount;
//     }
//
// }
//
// bankAccount.deposit(200);
// // console.log(bankAccount.withdraw(1000));



//Question Four

const inventory = {
    apple: 10,
    banana: 5,
    orange: 8,
    mango: 12,

};
    for(fruits in inventory){
        console.log(fruits + " : " + inventory[fruits]);
    }

    let totalFruits = 0;
    for(fruits in inventory){
        totalFruits += inventory[fruits];
    }

console.log(totalFruits);


//Question Five

// const company = {
//     name: "TechCorp",
//     location: "San Francisco",
//     employees: [
//         {id: 1, name: "Honour",
//     },

// }

