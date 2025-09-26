const bodyParser = require("body-parser");
const express = require("express");
const app = express();
const noteRoute = require("./routes/noteRoute");

app.use(bodyParser.json())


app.use("/Note" , noteRoute)

module.exports = app;