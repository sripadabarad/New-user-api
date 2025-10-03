const {validationResult} = require("express-validator");

const validate = (req,res,next) => {     // bcz its a middleware so we need to check the req,res,next
       
    const error = validationResult(req);   // validation ke bad sab yanha ata h ckeck hone ke liye 
    if(!error.isEmpty()){                // if in this line if the validations have error then catck into somewhere
        return res.status(400).json({
            success:false,
            errors:error.array()          // jo v error h stpe by step array me rahenge
        })
    }

    next();
}     

module.exports = validate;