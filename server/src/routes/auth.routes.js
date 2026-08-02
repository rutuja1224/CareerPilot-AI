const express = require("express");
const router = express.Router();
const protect = require("../middleware/auth.middleware");
const { register ,login,getMe} = require("../controllers/auth.controller");

router.post("/register", register);
router.post("/login",login);

router .get("/profile",protect,(req,res)=>{
    res.status(200).json({
    success:true,
    meassge:"Welcome to your profile",
})
})
router.get("/me", protect, getMe);
module.exports = router;