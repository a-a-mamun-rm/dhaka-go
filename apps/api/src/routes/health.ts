import { Router } from 'express';
import { sendSuccess } from '../utils/response';

export const healthRouter = Router();

healthRouter.get('/', (_req, res) => {
  sendSuccess(res, {
    status: 'ok',
    version: '0.1.0',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

healthRouter.get('/ping', (_req, res) => {
  res.status(200).json({ pong: true, timestamp: Date.now() });
});