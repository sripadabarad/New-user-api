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
        res.cookie("refreshToken",refreshToken,{
            httpOnly:true,
            secure:process.env.NODE_ENV == "production",
            sameSite:"Strict",
            maxAge:7 * 24 * 60 * 60 * 1000
        });

        // response from the sever
        res.status(201).json({
            success:true,
            message:"user registerd succesfully",
            userData:{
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


// login 

const login = async (req,res)=>{
    try {
        const {email,password} = req.body;

        // validation

        if(!email || !password){
            return res.status(400).json({
                success:false,
                message:"all fields are required"
            });
        }

        const user = await User.findOne({email}).select("+password");
        if(!user){
            return res.status(404).json({
                success:false,
                message:"user Not found or envalid email id"
            })
        }
        // comare the hashed password from the DB  it automatically compare with the haes psssword which is stored in database
        const isMatch = await user.comparePassword(password);
        if(!isMatch){
            return res.status(400).json({
                success:false,
                message:"password is not correct"
            })
        }

        //token generate

        const accessToken = generateAccessToken(user);
        const refreshToken = generateRefreshToken(user);

        //hashed the refreshtoken and saved into the data base
        user.refreshToken = await bcrypt.hash(refreshToken,10);
        await user.save();

        // and also saved the hased refreshtoken in the cookies 

        res.cookie("refreshToken", refreshToken ,{
            httpOnly:true,
            secure:process.env.NODE_ENV == "production",
            sameSite:"Strict",
            maxAge:7 * 24 * 60 * 60 * 1000
        });

        //responce to the fronted
        console.log(user);
        res.status(200).json({
            success:"true",
            message:"user login successfully",
            userData:{
                user:user._id,
                email:user.email,
                name:user.name,
                role:user.role
            },
            accessToken:accessToken
        })
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:"user login failed",
            error:error.message
        });
    }
}

const logout = async (req,res)=>{
    try {
        const refreshToken = req.cookies.refreshToken;
        if(!refreshToken){
            return res.status(400).json({
                success:false,
                message:"Token not provided"
            });
        }

        //verify the refreshToken

        let decoded;
            jwt.verify(refreshToken, process.env.REFRESH_SECRET_TOKEN);

            const user = await User.findOne({email})
        

        
    } catch (error) {
         return res.status(500).json({
            success:false,
            message:"user logout failed",
            error:error.message
        });
    }
}
module.exports = {register ,login };