import { Router } from 'express';
import { registerUser, loginUser, getUserById } from '../services/auth-service';
import { generateTokens, verifyRefreshToken, TokenPayload } from '../utils/jwt';
import { sendSuccess, sendError } from '../utils/response';
import { validate } from '../middleware/validate';
import { authenticate, AuthenticatedRequest } from '../middleware/auth';
import { loginSchema, registerSchema } from '../utils/validators';

export const authRouter = Router();

// POST /auth/register
authRouter.post('/register', validate(registerSchema), async (req, res, next) => {
  try {
    const { email, password, name, phone } = req.body;
    const result = await registerUser(email, password, name, phone);
    sendSuccess(res, result, 'Registration successful.', 201);
  } catch (err: any) {
    if (err.message?.includes('already exists')) {
      sendError(res, 409, err.message);
      return;
    }
    next(err);
  }
});

// POST /auth/login
authRouter.post('/login', validate(loginSchema), async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const result = await loginUser(email, password);
    sendSuccess(res, result, 'Login successful.');
  } catch (err: any) {
    if (err.message === 'Invalid email or password.') {
      sendError(res, 401, err.message);
      return;
    }
    if (err.message === 'Account has been deactivated.') {
      sendError(res, 403, err.message);
      return;
    }
    next(err);
  }
});

// POST /auth/refresh
authRouter.post('/refresh', async (req, res) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      sendError(res, 400, 'Refresh token is required.');
      return;
    }

    const decoded = verifyRefreshToken(refreshToken);
    const user = await getUserById(decoded.userId);
    if (!user) {
      sendError(res, 404, 'User not found.');
      return;
    }

    const payload: TokenPayload = { userId: user.id, email: user.email, isAdmin: user.isAdmin };
    const tokens = generateTokens(payload);
    sendSuccess(res, { tokens, user }, 'Token refreshed.');
  } catch {
    sendError(res, 401, 'Invalid or expired refresh token.');
    return;
  }
});

// GET /auth/me
authRouter.get('/me', authenticate, async (req: AuthenticatedRequest, res, next) => {
  try {
    const user = await getUserById(req.user!.userId);
    if (!user) {
      sendError(res, 404, 'User not found.');
      return;
    }
    sendSuccess(res, user);
  } catch (err) {
    next(err);
  }
});

// GET /auth/google  (stub)
authRouter.get('/google', (_req, res) => {
  const clientId = process.env.GOOGLE_CLIENT_ID || 'stub';
  const redirectUri = `${process.env.API_URL || 'http://localhost:3001'}/auth/google/callback`;
  const url = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=email%20profile`;
  res.redirect(url);
});

// GET /auth/facebook (stub)
authRouter.get('/facebook', (_req, res) => {
  const appId = process.env.FACEBOOK_APP_ID || 'stub';
  const redirectUri = `${process.env.API_URL || 'http://localhost:3001'}/auth/facebook/callback`;
  const url = `https://www.facebook.com/v19.0/dialog/oauth?client_id=${appId}&redirect_uri=${redirectUri}&scope=email`;
  res.redirect(url);
});