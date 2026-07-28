const express=require("express");
const app=express();
const authRoutes = require("./routes/auth.routes");

app.use(express.json());
app.get("/",(req,res)=>{
    res.send("Welcome to career Pilot AI backend");
});

app.use("/api/auth", authRoutes);

module.exports=app;