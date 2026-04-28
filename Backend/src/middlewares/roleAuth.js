const { sendForbidden } = require('../utils/responseHandler');
const MSG = require('../utils/message');

/**
 * RBAC middleware factory.
 * Usage: authorize('super_admin', 'staff')
 *
 * Expects authenticate() to have run first (req.user populated).
 */
const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return sendForbidden(res, MSG.AUTH_NO_TOKEN);
    }

    if (!allowedRoles.includes(req.user.role)) {
      return sendForbidden(res, MSG.FORBIDDEN);
    }

    next();
  };
};

/**
 * Shorthand role guards for common combos
 */
const isAdmin        = authorize('super_admin');
const isAdminOrStaff = authorize('super_admin', 'staff');
const isVolunteer    = authorize('volunteer');
const isDonor        = authorize('donor');
const isAnyRole      = authorize('super_admin', 'staff', 'volunteer', 'donor');

module.exports = {
  authorize,
  isAdmin,
  isAdminOrStaff,
  isVolunteer,
  isDonor,
  isAnyRole,
};
