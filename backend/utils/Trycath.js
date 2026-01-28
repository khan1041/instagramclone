

// utils/Trycath.js

const TryCatch = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch((err) => {
    console.error("Caught by TryCatch:", err.message);
    // Send a generic 500 error for uncaught exceptions
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: err.message,
    });
  });
};

export default TryCatch;