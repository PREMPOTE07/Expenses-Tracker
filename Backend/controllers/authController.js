const User = require("../models/User");
const jwt = require("jsonwebtoken");

//generate JWT token
const generateToken =(id) => {
    return jwt.sign({id},process.env.JWT_SECRET, {expiresIn: "1h"});
};

//Register User
exports.registerUser = async (req,res) => {
   const {fullName, email, password, profileImageUrl} = req.body;
   
   //validation check for missing fields
   if(!fullName || !email || !password){
    return res.status(400).json({message: "All fields are required"});
   }

   try {
    //check if email is already exists
    const existingUser  = await User.findOne({email});
    if(existingUser) {
        return res.status(400).json({message: "Email already exist"});
    }

    //create the user
    const user = await User.create({
        fullName,
        email,
        password,
        profileImageUrl,
    });

    res.status(201).json({
        id: user._id,
        user,
        token: generateToken(user._id),
    });
    
   } catch (error) {
     res
       .status(500)
       .json({message: "Error resigstering user", error: error.message});
   }
};

//Login User
exports.loginUser = async (req,res) => {};

//
exports.getUserInfo = async (req,res) => {};