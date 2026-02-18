const express = require('express');

const app = express();

app.get("/user",(req,res) =>{
    res.send({firstName: "Faiz", lastName: "Ansari"});
})

app.post("/user", (req,res) => {
    console.log(req.query);
    res.send("Data sent successfully");
})

app.delete("/user",(req,res) => {
    res.send("Deleted successfully");
})

//use will match all http methods and all routes that start with the specified path, in this case 
// "/test". So it will match "/test", "/test/abc", "/test/123" etc. It will not match "/testing" 
app.use("/test", (req,res) =>{
    res.send("test page");
});
//order of app.use important "/" should be at the end otherwise it will always execute and other routes will not work
app.use("/",(req,res) =>{
    res.send("home page");
})

app.listen(7777, ()=> {
    console.log("Server is running on port 7777...");
})

