const errorHandler = (err, req, res, next) => {
    console.error(err.message);
  
    if (err.message === "Only PDF files are allowed") {
      return res.status(400).json({
        success: false,
        message: err.message,
      });
    }
  
    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({
        success: false,
        message: "File size should be less than 10MB",
      });
    }
  
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  };
  
  export default errorHandler;