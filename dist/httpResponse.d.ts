import type { Request, Response } from 'express';
import { type ILogger, type IConfig } from './types.js';
declare const _default: (logger: ILogger, config: IConfig) => (req: Request, res: Response, responseStatusCode: number, responseMessage: string, data?: unknown) => void;
export default _default;
//# sourceMappingURL=httpResponse.d.ts.map