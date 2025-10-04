const { body , param , query } = require("express-validator");
const allowedCategory = require("../config/category");

// create or add note

const addNoteValidation = [
    body("title")
    .notEmpty().withMessage("Title cannot be empty")
    .isLength({min:5}).withMessage("Title should be at least 5 characters")
    .isLength({ max: 120 }).withMessage("Title cannot exceed 120 characters")
    .trim(),

    body("content")
    .notEmpty().withMessage("Content cannot be empty")
    .trim(),

    body("category")
    .optional() 
    .notEmpty().withMessage("Category cannot be empty")
    .isIn(allowedCategory).withMessage(`Category should be one of:${allowedCategory.join(", ")}`),

    body("tags")
    .optional()
    .isArray().withMessage("Tags must be an array of strings")
    .custom((tags) => tags.every(tag => typeof tag === "string" && tag.trim() !== ""))
    .withMessage("Each tag must be a string")
] 

//get all note 

const getAllNotesValidation = [
    query("page")
      .optional()
      .isInt({ min: 1 }).withMessage("Page must be a positive integer")
      .toInt(),

    query("limit")
      .optional()
      .isInt({ min: 1, max: 100 }).withMessage("Limit must be between 1 and 100")
      .toInt(),

    query("category")
      .optional()
      .isIn(allowedCategory).withMessage(`Category should be one of: ${allowedCategory.join(", ")}`),

    query("search")
      .optional()
      .isString().withMessage("Search must be a string")
      .trim(),

    query("populate")
      .optional()
      .isBoolean().withMessage("Populate must be a boolean")
      .toBoolean()
];

// update note validation

const updateNoteValidation = [
    param("id")
    .isMongoId().withMessage("Invalid Note ID"),

    body("title")
    .optional()
    .isLength({min:5}).withMessage("Title should be at least 5 character")
    .isLength({max:120}).withMessage("Title cannot exceed 120 characters")
    .trim(),

    body("content")
    .optional()
    .trim(),

    body("category")
    .optional()
    .isIn(allowedCategory)
    .withMessage(`Category should be one of: ${allowedCategory.join(", ")}`),

    body("tags")
    .optional()
    .isArray().withMessage("Tags must be an array of strings")
    .custom((tags)=>tags.every(tag => typeof tag === "string" && tag.trim() !== ""))
    .withMessage("Each tag must be a string"),

    body("isPinned")
    .optional()
    .isBoolean().withMessage("isPinned must be a boolean"),

    body("isArchived")
    .optional()
    .isBoolean().withMessage("isArchived must be a boolean")

];

//get or delete note 

const getOrDeleteNoteValidation = [

    param("id")
    .isMongoId().withMessage("Invalid Note ID"),

    query("populate")
    .optional()
    .isBoolean().withMessage("Populate must be a boolean")
    .isBoolean()
]


module.exports = {addNoteValidation,updateNoteValidation,getAllNotesValidation ,getOrDeleteNoteValidation};