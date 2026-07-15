const fs = require("fs");
const path = require("path");

let filePath = path.join(__dirname, "examplee.txt");

fs.readFile(filePath, "utf-8")
    .then((data) =>{
        console.log(data);
    })
    .catch((err)=>{
        console.log(err);
    });