console.log("start");
// console.log("middle"); //10s

// difference between arrow function and normal function
function test() {}
const test = () => {};

setTimeout(() => {
  console.log("middle");
}, 3000); //3secs
console.log("end");

// const test=()=>{

// }

// setTimeout(() => {
//   console.log("middle");
// }, 5000);
//5 secs

// function greet(param1,parm2){

// }
// array of fruits
// array = ["apple","banana","mango","orange"]
//params
function greet(name, callback) {
  console.log(callback, "callback");
  console.log(name, "name");
  callback();
}
function afterGreet() {
  console.log("Have a nice day.");
}
// passing function as an argument to another function
greet("Rajesh", afterGreet); //argument => Rajesh

// function params number , callback
//  another function  return square of a number
// processNumber(4,callbackFunc) => 4 * 4 => 16 output
