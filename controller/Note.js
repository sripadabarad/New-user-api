const Note = require("../models/Note.js");

// created
const create = async(req,res)=>{
    try {
        const {title, content, category, tags, isPinned, isArchived } = req.body;
        const note = new Note(req.body);
        await note.save();
        
        res.status(201).json({success:true,message:"Note created successfully",
            noteData:note
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"Failed to crate the note",
            error:error.message
        })
    }
};



//Get All Notes

const getAllNotes = async (req,res)=>{
    try {
        const getNotes = await Note.find();
        if(!getNotes){
            return res.status(404).json({
                success:false,
                message:"Note not found"
            });
        }
        res.status(200).json({
            success:true,
            message:"Fetched all Notes ",
            allNotes:getNotes
        });
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"failed to fetch the note",
            error:error.message
        })
    }
}


// Get Note by Id 

const getNote = async (req,res)=>{
    try {
        const getNote = await Note.findById(req.params.id);
        if(!getNote){

            return res.status(404).json({
                success:false,
                message:"Note not found"
            });
        }
            res.status(200).json({
                success:true,
                message:"fetched the Note by specific Id "|| "fetched the Note by specific user ",
                getNote:getNote
            });
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"failed to fetch the single note",
            error:error.message
        });
    }   
};

//Updated Notes  

const update = async (req,res) =>{
    try {
        const update = await Note.findByIdAndUpdate(req.params.id,req.body,{new:true , runValidators: true});
        if(!update){
            return res.status(404).json({
                success:false,
                messsage:"Note not found"
            })
        }
        res.status(200).json({
        success:true,
        message:"Note Updated successfully",
        update:update
    });
    } catch (error) {
         res.status(500).json({
            success:false,
            message:"failed to update",
            error:error.message
        });
    }  
} ;


//Delete Note

const deleteNote = async (req,res) => {
    try {
        const deletdTheNote = await Note.findByIdAndDelete(req.params.id);
        if(!deletdTheNote){
            return res.status(404).json({
                success:false,
                message:"Note not found"
            }); 
        }
            res.status(200).json({
                success:true,
                message:"Note Deleted successFully",
                deletdNote:deletdTheNote
            });

    } catch (error) {
       res.status(500).json({
            success:false,
            message:"failed to delted",
            error:error.message
        }); 
    }
}


module.exports = {create,getAllNotes,getNote,update,deleteNote};
