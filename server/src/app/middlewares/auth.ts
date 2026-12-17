import { NextFunction, Request, Response } from 'express';
import httpStatus from 'http-status-codes';
import { Secret } from 'jsonwebtoken';
import { db } from '../../prisma/db';
import config from '../config';
import ApiError from '../error/ApiError';
import { JwtHelper } from '../helpers/JwtHelper';

export const checkAuth =
    (...authRoles: string[]) =>
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const authHeader = req.headers.authorization;

            const accessToken = authHeader?.startsWith('Bearer ')
                ? authHeader.split(' ')[1]
                : req.cookies?.accessToken;

            if (!accessToken) {
                throw new ApiError(
                    httpStatus.UNAUTHORIZED,
                    'Access token is required'
                );
            }

            const accessSecret = config.jwt.access_secret;

            if (!accessSecret) {
                throw new ApiError(
                    httpStatus.INTERNAL_SERVER_ERROR,
                    'JWT access secret is not configured'
                );
            }

            const verifiedToken = JwtHelper.verifyToken(
                accessToken,
                accessSecret as Secret
            );

            if (typeof verifiedToken.email !== 'string') {
                throw new ApiError(
                    httpStatus.UNAUTHORIZED,
                    'Invalid access token'
                );
            }

            // Prisma 8 query
            const user = await db.orm.public.User.where({
                email: verifiedToken.email,
            }).first();

            if (!user || user.status !== 'ACTIVE') {
                throw new ApiError(
                    httpStatus.UNAUTHORIZED,
                    'User does not exist or is inactive'
                );
            }

            if (authRoles.length && !authRoles.includes(user.role)) {
                throw new ApiError(
                    httpStatus.FORBIDDEN,
                    'You are not authorized to access this route'
                );
            }

            req.user = verifiedToken;

            next();
        } catch (error) {
            next(error);
        }
    };
