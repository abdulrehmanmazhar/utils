import type { Request } from 'express';
import { type IConfig, type ILogger, type THttpError } from './types.js';
declare const _default: (logger: ILogger, config: IConfig) => (err: unknown, req: Request, errorStatusCode?: number) => THttpError;
export default _default;
//# sourceMappingURL=errorObject.d.ts.map