import type { NextFunction, Request } from 'express';
import type { IConfig, ILogger } from './types.js';
declare const _default: (logger: ILogger, config: IConfig) => (nextFunc: NextFunction, error: Error, req: Request, statusCode?: number) => void;
export default _default;
//# sourceMappingURL=httpError.d.ts.map