const express=require("express");
const app=express();

const authRoutes = require("./routes/auth.routes");
const resumeRoutes =require("./routes/resume.routes");

const cors = require("cors");

app.use(express.json());

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));

app.get("/",(req,res)=>{
    res.send("Welcome to career Pilot AI backend");
});

app.use("/api/auth", authRoutes);
app.use("/api/resume", resumeRoutes);

module.exports=app;