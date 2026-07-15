
const fs = require("fs");
const path = require("path");

let filePath = path.join(__dirname, "example.txt");
let content = "Hello, this is a sample text file sync.";

fs.writeFileSync(filePath, content);

console.log("File written successfully");
console.log("File written successfully");
console.log("File written successfully");
console.log("File written successfully");
