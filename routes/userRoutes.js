const express = require("express");
const router = express.Router();
const  {register ,login } = require("../controller/User.js");


router.post("/register" ,register);
router.post("/login",login);

module.exports = router;