const registerUser=(req,res)=>{
    console.log(req.body);
    res.send("User Registered Successfully");
};

module.exports={
    registerUser,
};