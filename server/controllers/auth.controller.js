require("dotenv").config();
const User = require("../models/model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken")

exports.signup = async (req, res) => {
  const { email, password, name, phone } = req.body;
  const existingUser = await User.findOne({ email });

  try {
    if (existingUser) {
      return res.status(400).json({
        success: false,
        msg: "User already exists",
      });
    }
    let hasPassword = bcrypt.hashSync(password, 10);
    const user = await User.create({
      name,
      phone,
      email,
      password: hasPassword,
    });
    return res.status(200).json({
      success: true,
      msg: "User created successfully",
      user,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      msg: "Something went wrong",
    });
  }
};
exports.signin = async (req, res) => {
  const {email, password} =req.body;
  const user = await User.findOne({ email });
  if (!email || !password) {
    return res.status(400).json({
      success: false,
      msg: "Please provide both email and password",
    });
  }
  if(!user){
    return res.status(400).json({
      success: false,
      msg: "User does not exist. Please register first.",
    });
  }
  payload = {
    name:user.name,
    email:user.email,
    phone:user.phone,
    id:user._id
  }
  if(bcrypt.compareSync(password, user.password)){
    let token = jwt.sign(payload,process.env.JWT_SECRET,{
      expiresIn: "1h",
    })
    console.log(token);
    return res.status(200).json({
      success: true,
      msg: "User signed in successfully",
      token,
      user
    })
  }

  


  
};
