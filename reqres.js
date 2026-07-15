[1:49 pm, 14/07/2026] Sumit Kumar: const express = require("express");
const path = require("path");

const app = express();

app.get("/", function(req, res) {
    res.send("<h1>hello world</h1>");
});

app.get("/about", function(req, res) {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/user/query", (req, res) => {
    res.send(req.query.name || "No name provided");
});

app.get("/user/param/:name", (req, res) => {
    res.send(req.params.name);
});

app.listen(3000, () => {
    console.log("server is running port :3000");
}); 