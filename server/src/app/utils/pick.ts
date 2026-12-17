const pick = <T extends object, K extends keyof T>(
    obj: T,
    keys: K[]
): Partial<Pick<T, K>> => {
    const result = {} as Partial<Pick<T, K>>;

    for (const key of keys) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            result[key] = obj[key];
        }
    }

    return result;
};

export default pick;
