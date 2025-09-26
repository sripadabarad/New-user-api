const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
    title:{
        type:String,
        trim:true,
        required:[true,"Titile  is required "],
        maxlength:[120,"Title cannot exceed 120 characters"]
    },
    content:{
        type:String,
        required:[true,"Content is required"],
    },
    user:{type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:false
    },
    category:{type:String,
        enum:["personal","work","study","others"],
        default:"others"
    },
    tags:[{type:String,trim:true}],
    isPinned:{type:Boolean,default:false},
    isArchived:{type:Boolean,default:false}
},{timestamps:true});


const Note = mongoose.model("Note",noteSchema);

module.exports = Note;