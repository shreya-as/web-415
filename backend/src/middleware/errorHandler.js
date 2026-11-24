/**
 * Central error handler.
 * Express recognises it as an error handler because it has 4 parameters
 * (err, req, res, next). Every error in the app ends up here, so all
 * error responses share the same JSON shape:
 *   { "success": false, "message": "...", "errors": [...] }
 */
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  // express.json() throws this when the body is not valid JSON
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({
      success: false,
      message: "Invalid request body. Please send valid JSON",
    });
  }

  // Errors we created ourselves carry a statusCode; anything else is a 500
  const statusCode = err.statusCode || 500;

  // Log server errors so they can be debugged (client errors are expected)
  if (statusCode >= 500) {
    console.error(err.cause || err);
  }

  const response = {
    success: false,
    message: statusCode >= 500 && !err.statusCode ? "Internal server error" : err.message,
  };

  // Validation errors include a list of every problem found
  if (err.errors) {
    response.errors = err.errors;
  }

  res.status(statusCode).json(response);
}

module.exports = errorHandler;
