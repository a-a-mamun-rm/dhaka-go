import { Router } from 'express';
import { searchRoutes, saveRouteHistory, getRouteHistory, checkDailySearchLimit } from '../services/route-service';
import { authenticate, optionalAuth, AuthenticatedRequest } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { sendSuccess, sendError } from '../utils/response';
import { routeSearchSchema } from '../utils/validators';

export const routeRouter = Router();

// POST /routes/search
routeRouter.post('/search', optionalAuth, validate(routeSearchSchema), async (req: AuthenticatedRequest, res, next) => {
  try {
    // Check search limit for authenticated users
    if (req.user) {
      const limit = await checkDailySearchLimit(req.user.userId);
      if (!limit.allowed) {
        sendError(res, 429, 'Daily search limit reached. Upgrade to Basic for unlimited searches.');
        return;
      }
    }

    const result = await searchRoutes(req.body);

    // Save history if authenticated
    if (req.user && result.routes.length > 0) {
      await saveRouteHistory(
        req.user.userId,
        result.from,
        result.to,
        req.body.mode || 'balanced',
        result.routes[0],
      ).catch((err) => console.error('Failed to save route history:', err));
    }

    sendSuccess(res, result);
  } catch (err) {
    next(err);
  }
});

// GET /routes/history
routeRouter.get('/history', authenticate, async (req: AuthenticatedRequest, res, next) => {
  try {
    const limit = parseInt(req.query.limit as string) || 20;
    const history = await getRouteHistory(req.user!.userId, Math.min(limit, 100));
    sendSuccess(res, history);
  } catch (err) {
    next(err);
  }
});

// POST /routes/save
routeRouter.post('/save', authenticate, async (req: AuthenticatedRequest, res, next) => {
  try {
    const { from, to, mode, route } = req.body;
    if (!from || !to || !route) {
      sendError(res, 400, 'Missing required fields: from, to, route.');
      return;
    }
    const history = await saveRouteHistory(req.user!.userId, from, to, mode || 'balanced', route);
    sendSuccess(res, history, 'Route saved.', 201);
  } catch (err) {
    next(err);
  }
});