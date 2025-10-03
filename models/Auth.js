const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const crypto = require("crypto");
const rolePermission = require("../config/rolePermission.js");


const userSchema = new mongoose.Schema({
    name:{type:String,required:[true,"name filed is requires"]},

    email:{type:String,lowercase:true,unique:true,require:[true,"email filed is required"]},

    password:{type:String,minlength:6,Select:false ,trim:true},

    role:{type:String,enum:["user","admin"],default:"user"},

    permission:{
        type:[String],
        default:function(){
            return rolePermission[this.role] || [];
        }
    },

    // // refresh token for JWT logout / invalidation
    refreshToken:{type:String},

    // // Forgot/Reset password fields
    resetPasswordToken:{type:String ,Select:false},
    resetPasswordExpire:{type:Date, Select:false},

},{timestamps:true});


// Hash password before saving
userSchema.pre("save",async function(next) {
    if(!this.isModified("password"))
        return next();

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password , salt);
});

//compare password method
userSchema.methods.comparePassword = async function(userEnterPassword) {
    return await bcrypt.compare(userEnterPassword,this.password);
}


userSchema.methods.generateResetToken = function(){
    const resetToken = crypto.randomBytes(20).toString("hex");

    //now hash token and add to userSchema
    this.resetPasswordToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");

    //set the expire time 15 minutes

    this.resetPasswordExpire = Date.now()+ 15 * 60 * 1000;

    return resetToken; // plain token for sending via email
}

const User = mongoose.model("User" , userSchema);

module.exports = User ;