const express = require("express");
const morgan = require("morgan");

// create an express application
const app = express();
const PORT = 4000;
// built in middleware
app.use(express.json());

app.use(morgan("dev"));
// custom middleware
const loggerReq = (req, res, next) => {
  console.log(`log: ${req.method} ${req.url} ${new Date()}`);
  next();
};
app.use(loggerReq);

const movies = [
  { id: 1, name: "Inception" },
  { id: 2, name: "Intersteller" },
  { id: 3, name: "PK" },
];
//output ["Incpetion","Intersteller","PK"]
// const numbers = [65, 44, 12, 4]; =>[650,440,120,40]
// const newArr= numbers.map(myFunction)
// function myFunction(num) {
//   return num * 10;
// }
// movies.map(function)/

// function movies_list =>

app.get("/api/users", (req, res) => {
  res.json({ name: "Hello from express!" });
});

// /api/users:id    path parameters  resource identify
// 1 shreya  /api/users/1  delete  edit
// 2 mallika
// 3 suprash

// /api/users?name="laptop"&sort_by= //name="laptop"  query paramters

app.get("/api/posts", (req, res) => {
  res.json({ name: "Hello from express!" });
});
app.post("/api/users", (req, res) => {
  console.log(req.body, "request body");
  res.json("Created Successfully");
});
app.listen(PORT, () => {
  return console.log(`Server running on http://localhost:${PORT}`);
});

// const loggerReq=(req,res,next)=>{
//     res.json(`${req.method} ${req.url} ${new Date()}`)

// }

// app.post("/api/users", (req, res) => {
//   console.log("body", req.body);
//   res.json({});
// });
