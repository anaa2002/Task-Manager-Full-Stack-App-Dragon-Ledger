function sendErrorDev(err, res) {
  return res.status(err.statusCode).json({
    status: err.status,
    message: err.message,
    error: err,
    stack: err.stack,
  });
}

function sendErrorProd(err, res) {
  if (!err.isOperational) {
    err.statusCode = 500;
    err.status = "fail";
    err.message = "Something went wrong!";
  }

  return res
    .status(err.statusCode)
    .json({ status: err.status, message: err.message });
}

export default function errorMiddleware(err, req, res, next) {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || "error";

  if (process.env.NODE_ENV === "production") {
    return sendErrorProd(err, res);
  } else {
    return sendErrorDev(err, res);
  }
}
