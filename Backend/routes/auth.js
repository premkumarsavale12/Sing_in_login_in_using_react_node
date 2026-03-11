const express = require("express");
const app = express();   // FIXED
const bcrypt = require("bcryptjs");
const User = require("../model/User");

app.use(express.json());


// Signup
app.post("/signup", async (req,res)=>{
  try{

    const {name,email,password} = req.body;

    // check duplicate email
    const existingUser = await User.findOne({ email });

    if(existingUser){
      return res.status(400).json({message:"Email already exists"});
    }

    const hashedPassword = await bcrypt.hash(password,10);

    const user = new User({
      name,
      email,
      password:hashedPassword
    });

    await user.save();

    res.json({message:"Signup successful"});

  }catch(err){
    console.log(err);
    res.status(500).send("Server Error");
  }
});


// Login
app.post("/login", async (req,res)=>{
  try{

    const {email,password} = req.body;

    const user = await User.findOne({email});

    if(!user){
      return res.json({message:"User not found"});
    }

    const isMatch = await bcrypt.compare(password,user.password);

    if(!isMatch){
      return res.json({message:"Invalid Password"});
    }

    res.json({message:"Login successful"});

  }catch(err){
    console.log(err);
    res.status(500).send("Server Error");
  }
});

module.exports = app;