import { Router } from 'express';
import { updateProfile, getSavedLocations, createSavedLocation, updateSavedLocation, deleteSavedLocation } from '../services/user-service';
import { authenticate, AuthenticatedRequest } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { sendSuccess, sendError } from '../utils/response';
import { profileUpdateSchema, savedLocationSchema } from '../utils/validators';

export const userRouter = Router();

// All user routes require authentication
userRouter.use(authenticate);

// GET /users/profile
userRouter.get('/profile', async (req: AuthenticatedRequest, res, next) => {
  try {
    const { getUserById } = await import('../services/auth-service');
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

// PUT /users/profile
userRouter.put('/profile', validate(profileUpdateSchema), async (req: AuthenticatedRequest, res, next) => {
  try {
    const user = await updateProfile(req.user!.userId, req.body);
    sendSuccess(res, user, 'Profile updated.');
  } catch (err) {
    next(err);
  }
});

// GET /users/locations
userRouter.get('/locations', async (req: AuthenticatedRequest, res, next) => {
  try {
    const locations = await getSavedLocations(req.user!.userId);
    sendSuccess(res, locations);
  } catch (err) {
    next(err);
  }
});

// POST /users/locations
userRouter.post('/locations', validate(savedLocationSchema), async (req: AuthenticatedRequest, res, next) => {
  try {
    const location = await createSavedLocation(req.user!.userId, req.body);
    sendSuccess(res, location, 'Location saved.', 201);
  } catch (err) {
    next(err);
  }
});

// PUT /users/locations/:id
userRouter.put('/locations/:id', validate(savedLocationSchema.partial()), async (req: AuthenticatedRequest, res, next) => {
  try {
    const location = await updateSavedLocation(req.params.id, req.user!.userId, req.body);
    sendSuccess(res, location, 'Location updated.');
  } catch (err) {
    next(err);
  }
});

// DELETE /users/locations/:id
userRouter.delete('/locations/:id', async (req: AuthenticatedRequest, res, next) => {
  try {
    await deleteSavedLocation(req.params.id, req.user!.userId);
    sendSuccess(res, null, 'Location deleted.');
  } catch (err) {
    next(err);
  }
});