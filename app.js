const bodyParser = require("body-parser");
const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const userRoute = require("./routes/userRoutes.js");
const noteRoute = require("./routes/noteRoute");


app.use(cookieParser());

app.use(express.json())
app.use(express.urlencoded({ extended:true }));


app.use("/api/auth" ,userRoute)

app.use("/note" , noteRoute);

app.get("/" , async(req,res)=>{
    res.send("sripada kumar sir your API is working well !")
})

module.exports = app;