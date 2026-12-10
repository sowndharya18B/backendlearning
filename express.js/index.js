const express =require('express');
const app = express();
app.use((req,res,next) => {//middleware is between req,res first middleware runs if does not 
    // mention function of next() it reload continuously does not give any output
    console.log("Request URL",req.url);
    //next();
})
app.get("/",(req,res)=>{
    res.status(200).send("Hello Express App");
})

app.post("/",(req,res)=>{
    res.status(200).send("Hello Express Post method");
})
//simple catch condition using middleware
app.use((req,res,next)=>{
    res.status(404).send("Page not found");
})
app.listen(5000,()=>{
    console.log("Server listening on Port 5000")
})
