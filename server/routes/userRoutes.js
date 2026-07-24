const express = require("express");
const router = express.Router();

const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");

const bcrypt = require("bcryptjs");



// Get Profile

router.get("/profile", authMiddleware, async(req,res)=>{

  try{

    const user = await User.findById(req.user.id)
    .select("-password");


    res.json(user);


  }
  catch(err){

    res.status(500).json({
      message:err.message
    });

  }

});





// Update Profile

router.put("/profile", authMiddleware, async(req,res)=>{


try{


const {name,email,password}=req.body;


const user = await User.findById(req.user.id);



if(name)
user.name=name;


if(email)
user.email=email;



if(password){

user.password = await bcrypt.hash(
password,
10
);

}



await user.save();



res.json({

message:"Profile Updated",

user:{
name:user.name,
email:user.email,
role:user.role
}

});



}
catch(err){

res.status(500).json({
message:err.message
});

}


});



module.exports = router;