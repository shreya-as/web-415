// console.log("hello");
// console.log("hello")
// console.log("hello")
// console.log("hello")
// console.log("hello")
//1000 times print

for (let i = 0; i < 5; i++) {
  if (i === 3) {
    continue;
  }
  console.log(i, "hello");
  // 0 0 < 5 => true
  //1 1<5 =>true
  //5 5<5 => false
}
let students = [
  { name: "Ram", age: 25, height: "5ft" },
  { name: "Ramita", age: 25, height: "5ft" },
  { name: "Shyam", age: 25, height: "5ft" },
];

for (let i = 0; i < students.length; i++) {
  // i<3
  console.log(students[i].name, "hello");
}

let i = 1;
while (i <= 5) {
  console.log(i, "while loop i");
  i++;
}

do {
  console.log(i, "while loop i");
} while (i < 5);
