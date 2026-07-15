const express = require("express");
const app = express();
const PORT = 3000;

const students = [
    { id: 1, name: "sumit", age: 22 },
    { id: 2, name: "amit", age: 24 },
    { id: 3, name: "sujit", age: 28 },
];

// Saare students ko get karne ke liye
app.get("/", (req, res) => {
    res.status(200).json(students);
});

app.get("/:id", (req, res) => {
   
    const studentID = parseInt(req.params.id);

 
    const student = students.find((u) => u.id === studentID);

    if (!student) {
         res.status(404).send("Student not found");
    }

         res.status(200).json({
          message: "student found",
          student : student,
         });

});

app.listen(3000, () => {
    console.log("Server is running on PORT : 3000");
});
