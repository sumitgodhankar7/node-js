

const app = express();
app.use(express.json());
app.use("/", (req, res, next) => {
    console.log("middleware triggered");
    next();
});
app.get("/", (req, res) => {
    console.log("GET request received");
    res.send("hii about (From GET request)");
});
app.post("/", (req, res) => {
    console.log("POST request received");
    const clientData = req.body; 
    console.log("Data received from client:", clientData);

    res.json({
        message: "Data received successfully  POST!",
        yourDataWas: clientData
    });
});