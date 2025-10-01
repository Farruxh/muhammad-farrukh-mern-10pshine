class ApiError extends Error{
    constructor(
        statusCode,
        message = "Something went wrong",
        errors = [],

    ){
        super(message);
        this.errors = errors
        this.message = message
        this.statusCode = statusCode
    }
}
export {ApiError}