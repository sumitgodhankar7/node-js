
const fs = require("fs");
const path = require("path");

let filePath = path.join(__dirname, "example.txt");
let content = "Hello, this is a sample text file callback.";

console.log(__dirname);

fs.writeFile(filePath, content, (err) => {
    if (err) {
        console.error("Error writing file:", err);  
    } else {
        console.log("File written successfully.");
    }
});