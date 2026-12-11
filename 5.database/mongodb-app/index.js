const express = require('express');
const app = express();
const userRoutes=require('./routes/users.js')
const User = require("./models/User");
const db = require('./db.js');
app.use(express.json()) //set json data into body 
//User routes
app.use("/api/users",userRoutes)
app.listen(3000,()=>{
    console.log("Server listening to mongodb://localhost:27017/")
})







