const jwt = require('jsonwebtoken');
const { sendUnauthorized } = require('../utils/responseHandler');
const MSG = require('../utils/message');

/**
 * Verifies the Bearer JWT from the Authorization header.
 * On success, attaches decoded payload to req.user.
 */
const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return sendUnauthorized(res, MSG.AUTH_NO_TOKEN);
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { id, email, role }
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return sendUnauthorized(res, MSG.AUTH_TOKEN_EXPIRED);
    }
    return sendUnauthorized(res, MSG.AUTH_INVALID_TOKEN);
  }
};

module.exports = { authenticate };
