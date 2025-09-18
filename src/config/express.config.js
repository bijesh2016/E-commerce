const express = require('express');
const router = require('./router.config');
// mongodb configure 
require("./mongodb.config");

// application 
const app = express()


// body parsers
app.use(express.json());      // content type: application/json
app.use(express.urlencoded()) // content type: x-www-form-urlencoded
// app.use()

// router mount
app.use(router)


// express 404 
app.use((req, res, next) => {
  next({
    message: "Resource not found",
    status: "NOT_FOUND",
    code: 404
  })

  // next(new Error("Resource not found"))
})

// error handling middleware 
app.use((error, req, res, next) => {

  console.log(error)
  
  let code = error.code || 500;
  let message = error.message || "Internal Server error...";
  let statusCode = error.status || "SERVER_ERROR";
  let detail = error.detail || null;

  // TODO: 
  if (error.name === "MongoServerError") {
    if(+error.code === 11000) {
      code = 400;
      message = "Validation Failed";
      statusCode = "VALIDATION_FAILED";
      
      detail = {}
      let field = Object.keys(error.keyPattern).pop() //  ['email'].pop() => 'email'
      detail = {
        [field]: `${field} should be unique`
      }
      
    }
  }
    res.status(code).json({
      error: detail,
      message: message,
      status: statusCode,
      options: null,
    });
})
// export 
module.exports = app;