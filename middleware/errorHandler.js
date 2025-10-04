const errorHandler = (err, req ,res, next) =>{
    console.log(err.stack);

    const statusCode = err.statusCode  || 500;
    const message = err.message || "Internal server error"
    
    res.status(statusCode).json({
        success:false,
        message,
        stack:process.env.NODE_ENV === "production"? null: err.stack
    })
}

module.exports = errorHandler ;
