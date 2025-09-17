function httpError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

// Express error middleware
function errorHandler(err, _req, res, _next) {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({ error: err.message || "Server error" });
}

module.exports = { httpError, errorHandler };
