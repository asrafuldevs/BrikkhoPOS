export type IOptions = {
    page?: string | number;
    limit?: string | number;
    skip?: string | number;
    sortBy?: string;
    sortOrder?: string;
};

export type IOptionsResult = {
    page: number;
    limit: number;
    skip: number;
    sortBy: string;
    sortOrder: 'asc' | 'desc';
};

const calculatePagination = (options: IOptions): IOptionsResult => {
    const page = Math.max(1, Number(options.page) || 1);

    const requestedLimit = Number(options.limit) || 10;

    const limit = Math.min(100, Math.max(1, requestedLimit));

    const skip = (page - 1) * limit;

    const sortBy = options.sortBy || 'createdAt';

    const sortOrder = options.sortOrder === 'asc' ? 'asc' : 'desc';

    return {
        page,
        limit,
        skip,
        sortBy,
        sortOrder,
    };
};

export const PaginationHelper = {
    calculatePagination,
};
