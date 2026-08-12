import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { rateLimit } from 'express-rate-limit';
import { errorHandler } from './middleware/error-handler';
import { authRouter } from './routes/auth';
import { userRouter } from './routes/users';
import { routeRouter } from './routes/routes';
import { subscriptionRouter } from './routes/subscriptions';
import { adminRouter } from './routes/admin';
import { healthRouter } from './routes/health';

const app = express();
const PORT = parseInt(process.env.PORT || '3001', 10);

// --- Security ---
app.use(helmet());
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true,
}));

// --- Rate Limiting ---
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: 'Too many requests, please try again later.' },
});
app.use(limiter);

// --- Body Parsing ---
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// --- Logging ---
app.use(morgan('dev'));

// --- Routes ---
app.use('/health', healthRouter);
app.use('/auth', authRouter);
app.use('/users', userRouter);
app.use('/routes', routeRouter);
app.use('/subscriptions', subscriptionRouter);
app.use('/admin', adminRouter);

// --- Error Handler ---
app.use(errorHandler);

// --- Start ---
app.listen(PORT, () => {
  console.log(`[Dhaka Go API] Running on http://localhost:${PORT}`);
  console.log(`[Dhaka Go API] Environment: ${process.env.NODE_ENV || 'development'}`);
});

export default app;