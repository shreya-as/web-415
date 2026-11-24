console.log("Hello world!");

var a = 20;
var b = 20;

var a = 30; //redeclaration
a = 50; //reassign
console.log(a + b, "a value");

let c = 100;
let d = 200;
// let c=500; cannot redeclare
c = 500; //reassign
console.log(c + d, "addition using let keyword");

const e = 100;
const f = 200;
// const e =300 // cannot redeclare
//  e=500; //reassign
console.log(e + f, "addition using const keyword");

// let and const is a block-scoped
if (true) {
  let block = "test block";
  console.log(block, "inside block");
}
// we cannot access this block
// console.log(block,"outside block")

function greet() {
  var firstName = "Ram thapa"; // var keyword is a function-scoped
  console.log(typeof firstName, "firstName inside function");
}

greet();
var test;
console.log(test, "test undefined");
// reference error can be accessed within a function only
// console.log(firstName, "firstName outside function");

// key value pairs
let student = {
  name: "Ram",
  age: 25,
  height: "5ft",
};

const firstName =student["name"]; // or use student.name 
console.log(firstName,"student name");

let fruits = ["Apple", "Banana", "Orange"];
let ages = [5, 10, 20, 40];

let students = [
  { name: "Ram", age: 25, height: "5ft" },
  { name: "Ramita", age: 25, height: "5ft" },
  { name: "Shyam", age: 25, height: "5ft" },
];
