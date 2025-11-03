import { HttpException, HttpStatus } from '@nestjs/common';

export class SessionNotFoundException extends HttpException {
  constructor() {
    super('Session not found', HttpStatus.UNAUTHORIZED);
  }
}

export class ContextExpiredException extends HttpException {
  constructor() {
    super('Cart session has expired', HttpStatus.GONE);
  }
}

export class ItemNotFoundException extends HttpException {
  constructor() {
    super('Item not found in cart', HttpStatus.NOT_FOUND);
  }
}
