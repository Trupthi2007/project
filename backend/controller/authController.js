// // import User from "../models/userSchema.js";
// import bcrypt from "bcrypt";
// import jwt from "jsonwebtoken";

// const SECRETKEY = "MysecretKey";

// export const registerUser = async (req,res)=>{

//  try{

//   const { username,useremail,userphone,userpassword } = req.body;

//   const existingUser = await User.findOne({email:useremail});

//   if(existingUser){
//     return res.json({
//       success:false,
//       message:"User already exists"
//     });
//   }

//   const hashedPassword = await bcrypt.hash(userpassword,10);

//   const newUser = await User.create({
//     name:username,
//     email:useremail,
//     phone:userphone,
//     password:hashedPassword,
//     role:"user"
//   });

//   res.json({
//     success:true,
//     message:"User registered successfully"
//   });

//  }catch(error){
//   res.json({
//    success:false,
//    message:"Register error"
//   });
//  }

// };


// export const loginUser = async (req,res)=>{

//  try{

//   const { useremail,userpassword } = req.body;

//   const userData = await User.findOne({email:useremail});

//   if(!userData){
//    return res.json({
//     success:false,
//     message:"User not found"
//    });
//   }

//   const match = await bcrypt.compare(
//    userpassword,
//    userData.password
//   );

//   if(!match){
//    return res.json({
//     success:false,
//     message:"Invalid password"
//    });
//   }

//   const token = jwt.sign(
//    {id:userData._id,role:userData.role},
//    SECRETKEY,
//    {expiresIn:"1d"}
//   );

//   res.json({
//    success:true,
//    token,
//    role:userData.role
//   });

//  }catch(error){

//   res.json({
//    success:false,
//    message:"Login error"
//   });

//  }

// };
import User from "../models/userSchema.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const SECRETKEY = "MysecretKey";

// REGISTER
export const registerUser = async (req, res) => {
  try {
    const { username, useremail, userphone, userpassword } = req.body;

    if (!username || !useremail || !userphone || !userpassword) {
      return res.status(400).json({ success: false, message: "All fields required" });
    }

    const existingUser = await User.findOne({ email: useremail });

    if (existingUser) {
      return res.status(400).json({ success: false, message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(userpassword, 10);

    const newUser = await User.create({
      name: username,
      email: useremail,
      phone: userphone,
      password: hashedPassword,
      role: "user"
    });

    res.json({ success: true });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// LOGIN
export const loginUser = async (req, res) => {
  try {
    const { useremail, userpassword } = req.body;

    const user = await User.findOne({ email: useremail });

    if (!user) {
      return res.status(401).json({ success: false, message: "User not found" });
    }

    const match = await bcrypt.compare(userpassword, user.password);

    if (!match) {
      return res.status(401).json({ success: false, message: "Invalid password" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      SECRETKEY,
      { expiresIn: "1d" }
    );

    res.json({
      success: true,
      token,
      role: user.role
    });

  } catch (err) {
    res.status(500).json({ success: false });
  }
};