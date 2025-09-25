const dotenv = require("dotenv");
const app = require("./app.js");
const conectDb = require("./config/conection.js");



dotenv.config();
conectDb();

const PORT = process.env.PORT || 4001

app.listen(PORT,()=>{
    console.log(`Mr your server is rocking on ${PORT} `);
});



