import { EApplicationEnvironment } from './types.js';
import { responseMessage } from './responseMessage.js';
export default (logger, config) => (err, req, errorStatusCode = 500) => {
    const errObj = {
        success: false,
        statusCode: errorStatusCode,
        request: {
            ip: req.ip || null,
            method: req.method,
            url: req.originalUrl
        },
        message: err instanceof Error ? err.message || responseMessage.SOMETHING_WENT_WRONG : responseMessage.SOMETHING_WENT_WRONG,
        data: null,
        trace: err instanceof Error ? { error: err.stack } : null
    };
    logger.info(`CONTROLLER ERROR`, {
        meta: errObj
    });
    if (config.ENV === EApplicationEnvironment.PRODUCTION) {
        delete errObj.request.ip;
        delete errObj.trace;
    }
    return errObj;
};
//# sourceMappingURL=errorObject.js.map