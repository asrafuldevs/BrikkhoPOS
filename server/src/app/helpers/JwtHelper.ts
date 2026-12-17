import jwt, { JwtPayload, Secret, SignOptions } from 'jsonwebtoken';

const generateTokens = (
    payload: object,
    secret: Secret,
    expiresIn: SignOptions['expiresIn']
): string => {
    return jwt.sign(payload, secret, {
        algorithm: 'HS256',
        expiresIn,
    });
};

const verifyToken = (token: string, secret: Secret): JwtPayload => {
    return jwt.verify(token, secret) as JwtPayload;
};

export const JwtHelper = {
    generateTokens,
    verifyToken,
};
