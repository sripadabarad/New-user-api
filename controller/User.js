const User = require("../models/Auth.js");
const bcrypt = require("bcrypt");
const {generateAccessToken,generateRefreshToken} = require("../util/token.js");


// register

const register = async(req,res)=>{
    try {
        const {name,email,password,role} = req.body;

        // validation check

        if(!name || !email || !password){
            return res.status(400).json({
                success:false,
                message:"all fileds are required"
            });
        }

        // check user alredy exists or not

        const userExist = await User.findOne({email});
        if(userExist){
            return res.status(400).json({
                success:false,
                message:"User alredy exist"
            })
        }
        // auto hased pre save 

        const user = new User({name,email,password,role});

        //generate token 

        const accessToken = generateAccessToken(user);
        const refreshToken = generateRefreshToken(user);
        
        // refreshtoken hased and stored in db also
        user.refreshToken = await bcrypt.hash(refreshToken,10);
        await user.save();

        // refreshtoen saved in cookie with hashed
        res.cookie("refreshtoken",refreshToken,{
            httpOnly:true,
            secure:process.env.NODE_ENV == "production",
            sameSite:"Strict",
            maxAge:7 * 24 * 60 * 60 * 1000
        });

        // response from the sever
        res.status(201).json({
            success:true,
            message:"user registerd succesfully",
            data:{
                id:user._id,
                name:user.name,
                email:user.email,
                role:user.role
            },
            accessToken:accessToken
            //option im showing acceshtoken in responce
        });

    } catch (error) {
        return res.status(500).json({
            success:false,
            message:"user registration failed",
            error:error.message
        });
    }
};

module.exports = register;