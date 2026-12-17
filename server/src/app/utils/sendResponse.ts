import { Response } from 'express';

type ResponseMeta = {
    page: number;
    limit: number;
    total: number;
};

type IResponse<T> = {
    statusCode: number;
    success: boolean;
    message: string;
    meta?: ResponseMeta;
    data?: T | null;
};

const sendResponse = <T>(res: Response, jsonData: IResponse<T>): void => {
    res.status(jsonData.statusCode).json({
        success: jsonData.success,
        message: jsonData.message,
        meta: jsonData.meta ?? null,
        data: jsonData.data ?? null,
    });
};

export default sendResponse;
