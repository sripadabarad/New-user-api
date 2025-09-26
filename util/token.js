const jwt = require("jsonwebtoken");

const generateAccessToken = (user) =>{
    return jwt.sign({id:user._id , role:user.role},
        process.env.ACCESS_SECRET_TOKEN,
        {expiresIn:"15m"})
};



const generateRefreshToken = (user) =>{
    return jwt.sign({id:user._id , role:user.role},
        process.env.REFRESH_SECRET_TOKEN,
        {expiresIn:"7d"})
};


module.exports = {generateAccessToken,generateRefreshToken} ;