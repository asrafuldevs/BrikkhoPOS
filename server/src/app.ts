import cookieParser from 'cookie-parser';
import cors from 'cors';
import express, { Application, NextFunction, Request, Response } from 'express';
import config from './app/config';
import ApiError from './app/error/ApiError';
import router from './app/routes';

const app: Application = express();

// CORS
app.use(
    cors({
        origin: config.cors_origin.split(','),
        credentials: true,
    })
);

// Parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Health Check
app.get('/', (_req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message: 'Server is running',
        uptime: process.uptime(),
    });
});

// API Routes
app.use('/api/v1', router);

// 404 Handler
app.use((_req, _res, next) => {
    next(new ApiError(404, 'API route not found'));
});

// Global Error Handler
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    const isApiError = err instanceof ApiError;

    const statusCode = isApiError ? err.statusCode : 500;

    const message = isApiError ? err.message : 'Internal Server Error';

    res.status(statusCode).json({
        success: false,
        message,
        error:
            config.node_env === 'development'
                ? err instanceof Error
                    ? err.message
                    : err
                : undefined,
    });
});

export default app;
