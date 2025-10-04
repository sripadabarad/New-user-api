const express = require("express");
const router = express.Router();
const {register ,login ,logout,refresh_Token , changePassword ,forgotPassword, resetPassword} = require("../controller/User.js");
const protect = require("../middleware/Authentication.js");
//validation milleware
const validate = require("../middleware/validation.js");
//now add the actuall validarion from validation file
const {
    registerValidation, 
    loginValidation ,
    changePasswordValidation ,
    forgotPasswordValidation,
    resetPasswordValidation 
} = require("../validation/uservalidation.js");


router.post("/register" ,registerValidation,validate,register);
router.post("/login",loginValidation,validate,login);
router.post("/logout",logout);
router.post("/refreshToken",refresh_Token);
router.post("/change-password", protect ,changePasswordValidation,validate, changePassword);
router.post("/forgot-password",forgotPasswordValidation,validate,forgotPassword);
router.post("/reset-password/:resetToken",resetPasswordValidation,validate,resetPassword );

module.exports = router;