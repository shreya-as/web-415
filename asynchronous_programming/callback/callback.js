//synchronously execution single threaded language
console.log("first");
console.log("second");
console.log("third");

// asynchronous programming non-blocking
// product api call  10s  blocker
// mega deals display api 10s
// 1000s lines of codes
console.log("first");
// simulate api call
setTimeout(() => {
  console.log("Second Fetching product....");
}, 10000); //10s

console.log("third");

function greet(firstname, callback) {
  //parameters
  // console.log(firstname,"firstname")
  console.log(`Hello ${firstname}`);
  callback();
  return `Hello ${firstname}`;
}

function printName() {
  console.log("Welcome");
}
// arguments
const greetName = greet("Ramita", printName);
console.log(greetName,"greetName")