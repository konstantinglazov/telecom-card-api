import { HttpException } from '@nestjs/common';
export declare class SessionNotFoundException extends HttpException {
    constructor();
}
export declare class ContextExpiredException extends HttpException {
    constructor();
}
export declare class ItemNotFoundException extends HttpException {
    constructor();
}
