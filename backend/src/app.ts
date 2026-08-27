import express, { Request, Response } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { noSqlSanitize } from './middleware/sanitize.js';
import rateLimit from 'express-rate-limit';
import morgan from 'morgan';
import mongoose from 'mongoose';
import { env } from './config/env.js';
import { errorHandler } from './middleware/errorHandler.js';
import { authRouter } from './modules/auth/auth.routes.js';
import { userRouter } from './modules/users/user.routes.js';
import { leadRouter } from './modules/leads/lead.routes.js';
import { projectRouter } from './modules/projects/project.routes.js';

export const app = express();

// 1. Security headers
app.use(helmet());

// 2. CORS - explicit origin allowlist with credentials
const allowedOrigins = env.CORS_ORIGINS.split(',').map((o) => o.trim());
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (e.g. mobile apps, curl, Postman in development)
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`Origin ${origin} not allowed by CORS policy`));
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS']
  })
);

// 3. Body parsing with strict size limits
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));
app.use(cookieParser());

// 4. NoSQL injection prevention (Express 5 safe)
app.use(noSqlSanitize);

// 5. HTTP request logging in development
if (env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// 6. Health & Readiness endpoints (Mounted before heavy rate limiting)
app.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

app.get('/ready', (_req: Request, res: Response) => {
  const isDbReady = mongoose.connection.readyState === 1;
  if (isDbReady) {
    res.status(200).json({
      status: 'ready',
      database: 'connected',
      timestamp: new Date().toISOString()
    });
  } else {
    res.status(503).json({
      status: 'unready',
      database: 'disconnected',
      timestamp: new Date().toISOString()
    });
  }
});

// 7. Rate Limiting Configuration
const isRateLimitDisabled = () => process.env.SKIP_RATE_LIMIT === 'true' || env.NODE_ENV === 'test';

const globalLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 100,
  skip: isRateLimitDisabled,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      code: 'RATE_LIMIT_EXCEEDED',
      message: 'Too many requests, please try again later.'
    }
  }
});

const authLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  skip: isRateLimitDisabled,
  skipSuccessfulRequests: false,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      code: 'RATE_LIMIT_EXCEEDED',
      message: 'Too many login attempts. Please wait 1 minute before retrying.'
    }
  }
});

app.use('/api', globalLimiter);
app.use('/api/v1/auth', authLimiter);

// 8. Root & API info endpoints
app.get('/', (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    data: {
      name: 'Spiritual Home Solutions API',
      version: '1.0.0',
      status: 'active',
      endpoints: {
        health: '/health',
        ready: '/ready',
        apiDocs: '/api/v1',
        projects: '/api/v1/projects'
      }
    }
  });
});

app.get('/api/v1', (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    data: {
      message: 'Welcome to Spiritual Home Solutions REST API v1',
      version: '1.0.0',
      routes: {
        health: 'GET /health',
        ready: 'GET /ready',
        projects: 'GET /api/v1/projects',
        projectDetails: 'GET /api/v1/projects/:id',
        leadCalculate: 'POST /api/v1/leads/calculate',
        leadConsultation: 'POST /api/v1/leads/consultation',
        leadStudioVisit: 'POST /api/v1/leads/studio-visit',
        adminLeads: 'GET /api/v1/leads (Auth required)',
        adminExportCsv: 'GET /api/v1/leads/export (Auth required)',
        authLogin: 'POST /api/v1/auth/login',
        authRefresh: 'POST /api/v1/auth/refresh',
        authLogout: 'POST /api/v1/auth/logout',
        userProfile: 'GET /api/v1/users/me (Auth required)'
      }
    }
  });
});

// 9. API Module Routes
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/users', userRouter);
app.use('/api/v1/leads', leadRouter);
app.use('/api/v1/projects', projectRouter);

// 9. 404 handler for unknown routes
app.use((_req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: {
      code: 'NOT_FOUND',
      message: 'The requested resource or endpoint does not exist'
    }
  });
});

// 10. Central Error Handler (must be last)
app.use(errorHandler);
