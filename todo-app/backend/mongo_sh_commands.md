1. Create / switch to a database
use studentDB


This switches to studentDB. If it doesn't exist, MongoDB selects it as the current database.
2. Check the current database
db


Output:
studentDB


3. Create a collection
db.createCollection("students")


Now you have created a students collection.
4. Insert data
db.students.insertOne({
    name: "Ram",
    age: 22,
    email: "ram@gmail.com"
})