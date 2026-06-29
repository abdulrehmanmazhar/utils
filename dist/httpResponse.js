import { EApplicationEnvironment } from './types.js';
export default (logger, config) => (req, res, responseStatusCode, responseMessage, data = null) => {
    const response = {
        success: true,
        statusCode: responseStatusCode,
        request: {
            ip: req.ip || null,
            method: req.method,
            url: req.originalUrl
        },
        message: responseMessage,
        data
    };
    logger.info(`CONTROLLER RESPONSE`, {
        meta: {
            success: response.success,
            statusCode: response.statusCode,
            request: response.request,
            message: response.message
        }
    });
    if (config.ENV === EApplicationEnvironment.PRODUCTION) {
        delete response.request.ip;
    }
    res.status(responseStatusCode).json(response);
};
//# sourceMappingURL=httpResponse.js.map