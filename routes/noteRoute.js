const express = require("express");
const router = express.Router();
const {create,getAllNotes,getNote,update,deleteNote} = require("../controller/Note");
const protect = require("../middleware/Authentication");
const validate = require("../middleware/validation");
const {addNoteValidation,
    updateNoteValidation,
    getAllNotesValidation,
    getOrDeleteNoteValidation
   } = require("../validation/notevalidation");


router.post("/" ,protect, addNoteValidation, validate, create);
router.get("/" ,protect, getAllNotesValidation, validate, getAllNotes);
router.get("/:id" ,protect, getOrDeleteNoteValidation, validate, getNote);
router.patch("/:id" ,protect, updateNoteValidation ,validate, update);
router.delete("/:id" , protect , getOrDeleteNoteValidation ,validate, deleteNote);


module.exports = router;



