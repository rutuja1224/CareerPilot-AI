const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
    try {

        const { fullName, email, password } = req.body;

        if (!fullName || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "User already exist with this email",
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            fullName,
            email,
            password: hashedPassword,
        });
        console.log("Original Password:", password);
        console.log("Hashed Password:", hashedPassword);

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: {
                id: newUser._id,
                fullName: newUser.fullName,
                email: newUser.email,
            },
        });
    }
    catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server Error",
        });
    }


};
const login = async (req, res) => {
    try{
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "Email and Password are required",

        })
    }
    const user = await User.findOne({ email });

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found",
        })
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
         return res.status(401).json({
            success: false,
            message: "Invalid Password",
        })
    
    }

    const token = jwt.sign(
        {
            id: user._id,
            email: user.email,
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "7d",
        }
    );

    res.status(200).json({
        success: true,
        message: "Login Successful",
        token: token,
        data: {
            id: user._id,
            fullName: user.fullName,
            email: user.email,
        }
    });
}

        catch (error) {
    console.log(error);

    res.status(500).json({
        success: false,
        message: "Server Error",
    })
        }
    
    }

    const getMe=async (req,res)=>{
        try{
            const user=await User.findById(req.user.id).select("-password");

            res.status(200).json({
                success:true,
                data:user,
            });
        }
        catch(error){
            console.error(error);
            res.status(500).json({
                success:false,
                message:"Server Error",
            });
        }
    }

module.exports = {
    register,
    login,
    getMe,
};