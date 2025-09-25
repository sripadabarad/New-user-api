const mongoose = require("mongoose");

const conectionDb = async () =>{
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/NOTEAPI")
        console.log("DB conection success");
    } catch (error) {
        console.error("DB conection failed")
        process.exit(1);
    }
};

module.exports = conectionDb;