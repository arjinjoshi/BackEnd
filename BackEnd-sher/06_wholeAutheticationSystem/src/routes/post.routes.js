const express = require('express');
const jwt = require("jsonwebtoken");
const userModel = require('../models/user.model');

const router = express.Router();

router.post("/create", async (req,res) => {
    const token = req.cookies.token;

    if(!token){
        res.status(401).json({
            message: "Unauthorized"
        })
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET) //token that you need to verify and second is secret key
        //return a object with id field which contains the id of user whose token was verified 

        const user = await userModel.findOne({
            _id: decoded.id
        })

        console.log(user);

    }catch(err){
         return res.status(401).json({
            message: "Token is invalid"
         })
    }


    res.send("Post created successfully");
})

module.exports = router