const express = require("express");
const router = express.Router();
const {register ,login ,logout,refresh_Token , changePassword ,forgotPassword, resetPassword} = require("../controller/User.js");
const protect = require("../middleware/Authentication.js");

router.post("/register" ,register);
router.post("/login",login);
router.post("/logout",logout);
router.post("/refreshToken",refresh_Token);
router.post("/change-password", protect , changePassword);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:resetToken", resetPassword );

module.exports = router;