"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemNotFoundException = exports.ContextExpiredException = exports.SessionNotFoundException = void 0;
const common_1 = require("@nestjs/common");
class SessionNotFoundException extends common_1.HttpException {
    constructor() {
        super('Session not found', common_1.HttpStatus.UNAUTHORIZED);
    }
}
exports.SessionNotFoundException = SessionNotFoundException;
class ContextExpiredException extends common_1.HttpException {
    constructor() {
        super('Cart session has expired', common_1.HttpStatus.GONE);
    }
}
exports.ContextExpiredException = ContextExpiredException;
class ItemNotFoundException extends common_1.HttpException {
    constructor() {
        super('Item not found in cart', common_1.HttpStatus.NOT_FOUND);
    }
}
exports.ItemNotFoundException = ItemNotFoundException;
//# sourceMappingURL=exceptions.js.map