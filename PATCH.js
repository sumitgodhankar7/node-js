

const express = require("express");
const app = express();

app.use(express.urlencoded());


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

// post =>  add new student

app.post("/",(req,res) =>{
    const user = {
        id : students.length + 1,
        name : req.body.name,
        age : res.body.age,
    };
    student.push(user);

    res.status(201).json({
        message: "user created",
        student: user,
    });

});

// put => update full data

  app.put("/:id",(req,res) =>{

    const studentID = parseInt(req.params.id);
    
    const user = student.find((u) => u. id === studentID);

    if(!userIndex) res.status(404).send("student not found");

    students[userIndex] = {
        id: studentID,
        name: req.body.name,
        age: req.body.age,

    };
  });
  
    res.status(201).json({
        message: "user update",
        student: user,
    });

     //PATCH => for Update one or someone
app.patch("/:id", (req, res) => {
    const studentId = parseInt(req.params.id);
    const userIndex = students.findIndex((u) => u.id === studentId);

    if (userIndex === -1) {
        return res.status(404).send("student not found");
    }

    if (req.body.name) students[userIndex].name = req.body.name;
    if (req.body.age) students[userIndex].age = req.body.age; 

    res.status(200).json({
        message: "user update",
        student: students[userIndex],
    });
});

// delete => for delet

   app.delete("/:id",(req,res)=>{
    const  studentId = parseIntz(req.params.id);
    let prevlen = student.length;

    students = students.filter((u)=> u.id !== studentId);

    if(prevlen == student.length)res.status(404).send("user not found");

    res.status(200).json({
        message: students.length,
    });

   });

    app.listen(3000, () => {
    console.log("Server is running on PORT : 3000");
});
