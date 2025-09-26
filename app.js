const bodyParser = require("body-parser");
const express = require("express");
const app = express();
const noteRoute = require("./routes/noteRoute");

app.use(bodyParser.json())


app.use("/note" , noteRoute);

app.get("/" , async(req,res)=>{
    res.send("sripada kumar sir your API is working well !")
})

module.exports = app;