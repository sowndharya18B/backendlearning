const express = require('express');
const router = express.Router();
const User = require('../models/User.js');
console.log("User model:", User);
//create user - POST /api/users/
router.post("/",async (req,res)=>{
    const user = new User(req.body);
    const saved = await user.save();
    res.status(201).json(saved)
})
//get all  users - GET /api/users/
router.get("/",async (req,res)=>{
    const users = await User.find();
    res.status(201).json(users);
})
//get single users - GET /api/users/:id
router.get("/:id",async (req,res)=>{

    console.log(req.params.id);
    const users = await User.findById(req.params.id);
    res.status(201).json(users);
})
//update users - GET /api/users/:id
router.put("/:id",async (req,res)=>{
//put alone does not update the data
    console.log(req.params.id);
    const users = await User.findById(req.params.id,req.body,{new:true});  //req.body update the data other not update 
    //{new:true} => shows updated data in postman terminal
    res.status(201).json(users);
})
//delete user - api/users/:id
router.delete("/:id",async (req,res)=>{
    const users = await User.findByIdAndDelete(req.params.id);
    res.sendStatus(204); //204 => does not return anything 
    //without delivering content "Deleted successfully" , it reloads for 204
    //so we use sendStatus 
})
module.exports=router;

