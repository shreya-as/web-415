/**
 * Runs when no route matched the request.
 * It must be registered AFTER all routes in app.js.
 */
function notFound(req, res) {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

module.exports = notFound;
