const express = require("express");
const router =  express.Router();
const auth = require("../middleware/auth");
const User = require("../db/userModel");

router.post("/profile/me", auth, async(req, res)=>{
    try {
        const {first_name, last_name,description , location, occupation} = req.body;
        const user = await User.findOne({_id : req.user.userId});
        user.first_name = first_name;
        user.last_name = last_name;
        user.description = description;
        user.location = location;
        user.occupation = occupation;
        await user.save();
        res.status(200).send({message: "update success"})
    } catch (error) {
        res.status(500).send({error : error.message});
    }
})
module.exports=router;