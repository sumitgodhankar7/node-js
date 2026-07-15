
const fs = require("fs/promise");
const path = require("path");
let filePath = path.join(__dirname, "example.txt");
let content = "Hello, this is a sample text file promis.";


fs.writeFile(filePath, content, {
    flag: "w"
})
   .then (()=> {
        console.log("File written successfully");  
    })
    .catch((err) => {
        console.error("Error writing file:", err);  
    });   
