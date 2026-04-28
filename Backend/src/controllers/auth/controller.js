const authService = require('./service');
const { registerSchema, loginSchema, refreshSchema } = require('./validation');
const { sendSuccess, sendCreated, sendBadRequest } = require('../../utils/responseHandler');
const MSG = require('../../utils/message');

const register = async (req, res, next) => {
  try {
    const { error, value } = registerSchema.validate(req.body, { abortEarly: false });
    if (error) return sendBadRequest(res, MSG.VALIDATION_ERROR, error.details.map(d => d.message));

    const result = await authService.register(value);
    return sendCreated(res, result, MSG.AUTH_REGISTER_SUCCESS);
  } catch (err) { next(err); }
};

const login = async (req, res, next) => {
  try {
    const { error, value } = loginSchema.validate(req.body, { abortEarly: false });
    if (error) return sendBadRequest(res, MSG.VALIDATION_ERROR, error.details.map(d => d.message));

    const result = await authService.login(value);
    return sendSuccess(res, result, MSG.AUTH_LOGIN_SUCCESS);
  } catch (err) { next(err); }
};

const refresh = async (req, res, next) => {
  try {
    const { error, value } = refreshSchema.validate(req.body);
    if (error) return sendBadRequest(res, MSG.VALIDATION_ERROR, error.details.map(d => d.message));

    const result = await authService.refresh(value.refreshToken);
    return sendSuccess(res, result, MSG.AUTH_REFRESH_SUCCESS);
  } catch (err) { next(err); }
};

const logout = async (req, res, next) => {
  try {
    await authService.logout(req.user.id);
    return sendSuccess(res, {}, MSG.AUTH_LOGOUT_SUCCESS);
  } catch (err) { next(err); }
};

const me = async (req, res, next) => {
  try {
    const user = await authService.me(req.user.id);
    return sendSuccess(res, user, MSG.USER_FETCHED);
  } catch (err) { next(err); }
};

module.exports = { register, login, refresh, logout, me };
