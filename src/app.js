const express = require('express');

const app = express();

app.use("/",(req,res) =>{
    res.send("home page");
})

app.use("/test", (req,res) =>{
    res.send("test page");
});

app.listen(7777, ()=> {
    console.log("Server is running on port 7777...");
})

