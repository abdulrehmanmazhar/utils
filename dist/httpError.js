import errorObject from './errorObject.js';
export default (logger, config) => (nextFunc, error, req, statusCode = 500) => {
    const errObj = errorObject(logger, config)(error, req, statusCode);
    return nextFunc(errObj);
};
//# sourceMappingURL=httpError.js.map