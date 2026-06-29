import type { IConfig, ILogger } from './types.js';
declare class ServerUtils {
    private config;
    private logger;
    configure(logger: ILogger, config: IConfig): void;
    httpResponse(): (req: import("express").Request, res: import("express").Response, responseStatusCode: number, responseMessage: string, data?: unknown) => void;
    httpError(): (nextFunc: import("express").NextFunction, error: Error, req: import("express").Request, statusCode?: number) => void;
}
export declare const serverUtilities: ServerUtils;
export type { ILogger, IConfig, THttpResponse, THttpError } from './types.js';
export { EApplicationEnvironment } from './types.js';
//# sourceMappingURL=index.d.ts.map