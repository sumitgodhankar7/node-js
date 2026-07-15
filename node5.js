const fs = require("fs");
const fs = require("fs");
const path = require("path");

let filePath = path.join(__dirname, "example.txt");
let content = "Hello, this is a sample text file sync.";

fs.readFile(filePath, "utf-8", (error, data) => {

    if (error) throw error;
    console.log(data)
});

console.log("syncronus");const path = require("node:path");
