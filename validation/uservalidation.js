const {body} = require("express-validator");
const allowedRoles = require("../config/roles");

// registration ka validation
const registerValidation = [
    body("name")
    .exists().withMessage("Name is required")
    .notEmpty().withMessage("Name is required")
    .isLength({min:3}).withMessage("Name should be atleast 3 charachter"),

    body("email")
    .exists().withMessage("Email is required")
    .notEmpty().withMessage("Email can't be empty")
    .isEmail().withMessage("Enter a valid email")
    .normalizeEmail(),

    body("password")
    .exists().withMessage("password is required")
    .notEmpty().withMessage("password can not be empty")
    .isLength({min:5}).withMessage("password should be atleast 5 character")
    .trim(),

    body("confirmPassword")
    .exists().withMessage("confirmPassword is required")
    .notEmpty().withMessage("confirmPassword cannot be empty")

    // check the both will same if wrong then throw  the errors
    .custom((value,{req})=>{
        if(value !== req.body.password){
            throw new Error("ConfirmPassword and password should be same");
        }
        return true // validation pass
    }),
    body("role")
    .notEmpty().withMessage("role is required")
    .isIn(allowedRoles)
    .withMessage(`Role should be one of : ${allowedRoles.join(", ")}`)
];

//login ka validation

const loginValidation = [
     body("email")
    .exists().withMessage("Email is required")
    .notEmpty().withMessage("Email can't be empty")
    .isEmail().withMessage("Enter a valid email")
    .normalizeEmail(),

    body("password")
    .exists().withMessage("Password is required")
    .notEmpty().withMessage("password can not be empty")
    .isLength({min:5}).withMessage("password should be atleast 5 character")
    .trim()
];

// change password ka validation

const changePasswordValidation = [

    body("oldPassword")
    .exists().withMessage("oldPassword is required")
    .notEmpty().withMessage("oldpassword can not be empty")
    .trim(),

    body("newPassword")
    .exists().withMessage("newPassword is required")
    .notEmpty().withMessage("newPassword cannot be empty")
    .isLength({min:5}).withMessage("newPassword should be alteast 5 charachter")
    .trim()

    // it checks the new password should be diffrent from the old password

    .custom((value ,{req}) =>{
        if(value === req.body.oldPassword){
            throw new Error("newPassword is can not be same as oldPassword");
        }

        return true // validation pass
    })
    
    ,

    body("confirmPassword")
    .exists().withMessage("confirmPassword is required")
    .notEmpty().withMessage("confirmPassword cannot be empty")
    .custom((value,{req}) =>{

        // agar validation wrong then error message show karega
        if(value !== req.body.newPassword){
            throw new Error("ConfirmPassword does not match with newPassword")
        }
        //jab validation sahi h then age badh ne k liye true karna padtaa h custom me 
        return true;
    })
];

const forgotPasswordValidation = [
        body("email")
        .exists().withMessage("email is required")
        .notEmpty().withMessage("email should be not empty")
        .isEmail().withMessage("Enter a valid email ")
        .normalizeEmail()
];

const resetPasswordValidation  = [
        body("newPassword")
        .exists().withMessage("newPassword is required")
        .notEmpty().withMessage("newPassword is cannot be empty")
        .isLength({min:5}).withMessage("newPassword should be atleast 5 charachter")
        .trim(),

        body("confirmPassword")
        .exists().withMessage("confirmPassword is required")
        .notEmpty().withMessage("confirmPassword should be not empty")
        // this is verify the both password will same
        .custom((value ,{req}) =>{
            if(value !== req.body.newPassword){
                throw new Error("Password do not match");
            }
            return true; // validation pass
        })
]

module.exports = { 
    registerValidation, 
    loginValidation ,
    changePasswordValidation ,
    forgotPasswordValidation,
    resetPasswordValidation 
};