const User = require("../models/Auth.js");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const sendEmail = require("../util/sendMail.js");
const {generateAccessToken,generateRefreshToken} = require("../util/token.js");


// register

const register = async(req,res)=>{
    try {
        const {name,email,password,role} = req.body;

        // validation check

        // if(!name || !email || !password){
        //     return res.status(400).json({
        //         success:false,
        //         message:"all fileds are required"
        //     });
        // }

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

        // if(!email || !password){
        //     return res.status(400).json({
        //         success:false,
        //         message:"all fields are required"
        //     });
        // }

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
        res.status(200).json({
            success:true,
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

// logout

const logout = async (req,res)=>{

    try {

        // get the refreshToken from the cookie

        const refreshToken = req.cookies.refreshToken;
        if(!refreshToken){
            return res.status(400).json({
                success:false,
                message:"Token not provided"
            });
        }

        //verify the refreshToken

        let decoded;
        try{
            decoded =  jwt.verify(refreshToken, process.env.REFRESH_SECRET_TOKEN);
        }catch(error){
            return res.status(401).json({
                success:false,
                message:"token is not valid or expire"
            });
        }

        // find user from DB

            const user = await User.findById(decoded.id);
            if(!user || !user.refreshToken){
                return res.status(401).json({
                    success:false,
                    message:"user not found or no refreshToken found"
                })
            };

            //compare hashed refreshtoken 

            const isValid = await bcrypt.compare(refreshToken , user.refreshToken);
            if(!isValid){
                return res.status(400).json({
                    success:false,
                    message:"Invalid refresh token "
                })
            }

            // Null the refreshToken from the dataBase 

            user.refreshToken = null;
            await user.save();

            // also celar the resfreshToken from the Database

            res.clearCookie("refreshToken",{
                httpOnly:true,
                secure:process.env.NODE_ENV == "production",
                sameSite:"Strict",
            });

            // response to the server

            res.status(200).json({
                success:true,
                message:"user logout successfully",
                userData:{
                    id:user._id,
                    name:user.name,
                    email:user.email
                }
            });

    } catch (error) {
         return res.status(500).json({
            success:false,
            message:"user logout failed",
            error:error.message
        });
    }
}
// refreshtoken

const refresh_Token = async (req,res)=>{
        try {
            // get the refreshToken from the cookies

            const token = req.cookies.refreshToken;
            if(!token){
                return res.status(401).json({
                    success:false,
                    message:"No token provided"
                });
            }

            // verify the refreshtoken

            let decoded;
            try{
                decoded = jwt.verify(token,process.env.REFRESH_SECRET_TOKEN);
            }catch(error){
                return res.status(401).json({
                    success:false,
                    message:"Invalid refreshToken or expire"
                });
            }

            // find user refreshtoken from the Database

            const user = await User.findById(decoded.id);
            if(!user || !user.refreshToken){
                return res.status(401).json({
                    success:false,
                    message:"user not found or No refreshToken found"
                });
            }

            //compare the hashed refreshToken

            const isValid = await bcrypt.compare(token,user.refreshToken);
            if(!isValid){
                return res.status(401).json({
                    success:false,
                    message:"invalid refresh Token "
                });
            };

            // generate new accesstoken or new refreshToken 
            const newAccessToken = generateAccessToken(user);
            const newRefreshToken = generateRefreshToken(user);

            // save the new hashed refreshtoken in the database
            user.refreshToken = await bcrypt.hash(newRefreshToken,10);
            await user.save();

            //save the plain refreshtoken in the cookies
            res.cookie("refreshToken",newRefreshToken,{
                httpOnly:true,
                secure:process.env.NODE_ENV == "production",
                sameSite:"Strict",
                maxAge: 7 * 24 * 60 * 60 * 1000
            });

            //response to the client
            res.status(200).json({
                success:true,
                message:"New access token gererated",
                accessToken:newAccessToken
            });
        } catch (error) {
            res.status(500).json({
                success:false,
                message:"failed to generate new access token",
                error:error.message
            });
        }
}


const changePassword = async (req,res)=>{
    try {
        //need to find the user by id so we need jwt id
        const userId = req.user.id ;
        const {oldPassword , newPassword , confirmPassword} = req.body;

        //now validate 

        // if(!oldPassword || ! newPassword || ! confirmPassword){
        //     return res.status(400).json({
        //         success:false,
        //         message:"old , new or confirm password fileds are required"
        //     });
        // }

        // now we have to check the both new and confirm password should be the same

        // if(newPassword !== confirmPassword){
        //     return res.status(404).json({
        //         success:false,
        //         message:"newpassword and confirmpassword do not match"
        //     });
        // }

        // now find the user to check the old password 

        const user = await User.findById(userId).select("+password");
        if(!user){
            return res.status(404).json({
                success:false,
                messsage:"user not found"
            });
        }
        
        // now we will compare our old password which is the user give is it match with the hased db password or not 
        const isValid = await bcrypt.compare(oldPassword,user.password);
        if(!isValid){
            return res.status(400).json({
                success:false,
                message:"oldpassword is not correct"
            });
        }

        // Now compare the check the oldpassword wtih the newpassword
        // if(oldPassword === newPassword){
        //     return res.status(400).json({
        //         success:false,
        //         message:"oldpassword and newpassword can not be the same "
        //     });
        // } 

    // password is already hashed by the pre save hook

        user.password = newPassword ;
        user.refreshToken = null;  // we null the refreshtoken from the data 
        await user.save();

        //response to the client
        res.status(200).json({
            success:true,
            message:"password change successfully"
        });
    } catch (error) {
        res.status(500).json({
                success:false,
                message:"user password change failed",
                error:error.message
            });
    }

};

const forgotPassword = async (req,res) =>{
        try{
            const {email} = req.body;
            //validation is imortant

            // if(!email){
            //     return res.status(400).json({
            //         success:false,
            //         message:"email is required"
            //     });
            // }

            //find the user from database
            const user = await User.findOne({email});
            if(!user){
                return res.status(404).json({
                    success:false,
                    message:"user not found"
                });
            }

            const resetToken = user.generateResetToken();   // plian token from the method
            await user.save({validateBeforeSave:false});     // hesed token save in db

            const resetLink = `${process.env.FRONTEND_URL}/api/auth/reset-password/${resetToken}`;

            try {
                await sendEmail(
                email,
                "Password reset",
                `reset your password using : ${resetLink}`,
            );
            res.status(200).json({
                success:true,
                message:"password reset link is sent to your email"
            });
            } catch (error) {
                res.status(500).json({success:false,message:error.message})
            };
        }catch(error){
            res.status(500).json({
                success:false,
                message:"failed to send reset token",
                error:error.message
            });
        }   
};

const resetPassword = async (req,res) =>{
    try{

        const {resetToken}= req.params;

        const {newPassword , confirmPassword} = req.body;

        // if(!newPassword || ! confirmPassword){
        //     return res.status(400).json({
        //         success:false,
        //         message:"provide your newpassword and confirmpassword"
        //     });
        // };

        // if(newPassword !== confirmPassword){
        //     return res.status(400).json({
        //         success:false,
        //         message:"newpassword and confirmpassword Should be same"
        //     });
        // }

        const hashedToken =  crypto.createHash("sha256").update(resetToken).digest("hex");

        const user = await User.findOne({
            resetPasswordToken:hashedToken,
            resetPasswordExpire:{$gt:Date.now()}
        }).select("+password");

        if(!user){
            return res.status(404).json({
                success:false,
                message:"token invalid or expire"
            })
        };

        user.password = newPassword ;
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined ;
        user.refreshToken = null;
        await user.save();


        res.status(200).json({
            success:true,
            message:"password reset successfully"
        });

    }catch(error){
        res.status(500).json({
            success:false,
            message:"failed to reset the password",
            error:error.message
        });
    }
}; 

module.exports = {register ,login ,logout,refresh_Token , changePassword ,forgotPassword, resetPassword};

