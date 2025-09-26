const express = require("express");
const router = express.Router();
const {create,getNotes,getNote,update,deleteNote} = require("../controller/Note");


router.post("/" , create);
router.get("/" , getNotes);
router.get("/:id" , getNote);
router.patch("/:id" , update);
router.delete("/:id" ,deleteNote);


module.exports = router;



