// key value pairs
let student = {
  name: "Ram",
  age: 25,
  height: "5ft",
};
const firstName = student["name"]; // or use student.name
console.log(firstName, "student name");
console.log(typeof student, "student");
let fruits = ["Apple", "Banana", "Orange"]; //array of string
//  0 , 1 , 2,  3
let ages = [5, 10, 20, 40, 40]; //array of numbers
console.log(ages.length, "ages");
// array of objects
let students = [
  { name: "Ram", age: 25, height: "5ft" },
  { name: "Ramita", age: 25, height: "5ft" },
  { name: "Shyam", age: 25, height: "5ft" },
];
console.log(typeof students, "students");

// sets
const fruits1 = new Set(["apple", "banana", "mango", "banana"]);
console.log(fruits1, "fruits1");
console.log(fruits1.has("apple"), "Apple in set"); // true

fruits1.add("banana");
fruits1.delete("banana");
console.log(fruits1.size, "set size"); //3
