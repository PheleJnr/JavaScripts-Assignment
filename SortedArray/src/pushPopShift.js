// const q = ['Ada', 'Tunde'];
// q.push('Zainab');
// console.log(q.shift());
// q.unshift('ife');
// console.log(q.pop());
// console.log(q);
//
//
// const name = ["Ada", "Tunde", "Zainab"];
// console.log(name.includes("Tunde"));
// console.log(name.indexOf("Zainab"));
// console.log(name.indexOf("Chidi"));
// console.log(name.slice(1, 3));
// console.log(name.concat(["Ife"]));


// const a = ["Ada", "Tunde"];
// const b = a;
// b.push('Zainab');
// console.log(a);

// mutability - shared vs copied

// const a = ["Ada", "Tunde"];
// const copy = [...a];
// copy.push("Zainab");
// console.log(a);
// console.log(copy);
// const same = a;
// console.log(same === a, copy === a);

// problem: numbers with no meaning

// const student = ["Ada", 19, "Javascript"];
// console.log(student);

// objects: named Values

// const student = {
//   name : "Ada",
//   age : 19,
//   course : "Javascript"
//   };
//
// console.log(student.name);
// console.log(student.age);
// console.log(student.course);


// Dot vs bracket, add and delete

// const student = {name : "Ada",age : 19,};
// const field = "age";
// console.log(student.field, student[field]);
// student.grade = "A";
// delete student.age;
// console.log("age" in student, "grade" in student);
// console.log(student);


// functionObjectinJS

const student = {
  name: "Ada",
  greeting() {
    console.log("Hi, I am " + this.name);

  }
};

student.greeting();
console.log(typeof student.greeting);

// ArrayOfAnObject

const students = [
  {name: "Ada", age: 25},
  {name: "Honour", age: 19},
]

console.log(students[1].name);
for(const student of students){
  console.log(student.name + " " + student.age);
}


// KeyAndObjectEntries

const marks = {
  math : 80,
  english : 65,
}
console.log(Object.keys(marks));
console.log(Object.values(marks));
for(const [subject, mark] of Object.entries(marks)){
  console.log(subject);
}


// equalObject

const a = { x:1 };
const b = { x:1 };
console.log(a==b, a===b);
console.log(a===b);

// Strict equals compares the reference not the contents


const a = { x: 1 };
const b = { x: 1 };
const c = a;
console.log(a===b);
console.log(a===c);
console.log(JSON.stringify(a) === JSON.stringify(b));

// Stringify convert object into JSON string
// JSON means JavaScript Object Notation

