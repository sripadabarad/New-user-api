const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");


const userSchema = new mongoose.Schema({
    name:{type:String,required:[true,"name filed is requires"]},
    email:{type:String,lowercase:true,unique:true,require:[true,"email filed is required"]},
    password:{type:String,minlength:6,Select:false},
    role:{type:String,enum:["user","admin"],default:"user"},
    refreshToken:{type:String}
},{timestamps:true});


// Hash password before saving
userSchema.pre("save",async function(next) {
    if(!this.isModified("password"))
        return next();

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password , salt);
});

//compare password method
userSchema.methods.comparePassword = async function (userEnterPassword) {
    return await bcrypt.compare(userEnterPassword,this.password);
}

const User = mongoose.model("User" , userSchema);

module.exports = User ;