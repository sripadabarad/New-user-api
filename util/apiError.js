class ApiError extends Error {
    constructor(statusCode , message ,isOperational = true ){
        super(message);  // parent ka constuctor ko v use kar raha h child
        this.statusCode = statusCode ;  //isme this yani khuda constructor khud use kar raha h
        this.isOperational = isOperational ;
    }
};

module.exports =  ApiError;