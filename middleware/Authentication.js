const jwt = require("jsonwebtoken");
const User = require("../models/Auth.js");

const protect = async (req,res,next)=>{
        try {
            const authHeader = req.headers.authorization;
            if(!authHeader || !authHeader.startsWith("Bearer ")){
                return res.status(401).json({
                    success:false,
                    message:"No token provided"
                });
            }

            //  get the token 
            const token = authHeader.split(" ")[1];

            //verify the JWT token
            const decoded = jwt.verify(token,process.env.ACCESS_SECRET_TOKEN);

            //learn new things now ftech the user Info from the DB

            const user = await User.findById(decoded.id);
            if(!user){
                return res.status(401).json({
                    success:false,
                    message:"user not found"
                })
            };

             // Attach only safe info

            req.user = {
                id:user._id,
                email:user.email,
                role:user.role
            }
             next();
        } catch (error) {
            res.status(401).json({
                success:false,
                message:"unauthorized",
                error:error.message
            })
        };
};


module.exports = protect;