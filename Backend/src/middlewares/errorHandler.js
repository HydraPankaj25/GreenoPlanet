const logger = require('../utils/logger');
const { sendError } = require('../utils/responseHandler');
const MSG = require('../utils/message');

/**
 * Global error handler — must be registered LAST in Express middleware chain.
 * Catches all errors thrown/passed via next(err).
 */
const errorHandler = (err, req, res, next) => { // eslint-disable-line no-unused-vars
  // Log the error
  logger.error(`${req.method} ${req.originalUrl} — ${err.message}`, { stack: err.stack });

  // Prisma errors
  if (err.code === 'P2002') {
    return sendError(res, 'A record with this value already exists (duplicate).', 409);
  }
  if (err.code === 'P2025') {
    return sendError(res, 'Record not found.', 404);
  }

  // JWT errors (should be caught in middleware, but just in case)
  if (err.name === 'JsonWebTokenError') {
    return sendError(res, MSG.AUTH_INVALID_TOKEN, 401);
  }
  if (err.name === 'TokenExpiredError') {
    return sendError(res, MSG.AUTH_TOKEN_EXPIRED, 401);
  }

  // Multer errors
  if (err.code === 'LIMIT_FILE_SIZE') {
    return sendError(res, `File too large. Max size: ${process.env.MAX_FILE_SIZE_MB || 5}MB`, 400);
  }

  // Validation errors (Joi)
  if (err.isJoi) {
    return sendError(res, MSG.VALIDATION_ERROR, 422, err.details.map(d => d.message));
  }

  // Default
  const status = err.status || err.statusCode || 500;
  const message = (status < 500 ? err.message : null) || MSG.INTERNAL_ERROR;

  return sendError(res, message, status);
};

module.exports = { errorHandler };
