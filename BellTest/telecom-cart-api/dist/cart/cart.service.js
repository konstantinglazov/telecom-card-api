"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CartService = void 0;
const common_1 = require("@nestjs/common");
const uuid_1 = require("uuid");
const salesforce_cart_client_service_1 = require("./salesforce-cart-client.service");
const exceptions_1 = require("./exceptions");
let CartService = class CartService {
    sfClient;
    sessions = new Map();
    constructor(sfClient) {
        this.sfClient = sfClient;
    }
    initCart(customerId) {
        const sessionToken = (0, uuid_1.v4)();
        const sfContext = this.sfClient.createContext(customerId);
        const session = {
            sessionToken,
            sfContextId: sfContext.id,
            customerId,
            expiresAt: sfContext.expiresAt,
        };
        this.sessions.set(sessionToken, session);
        const cart = this.sfClient.getCart(sfContext.id);
        return { sessionToken, cart };
    }
    getCart(sessionToken) {
        const session = this.getSession(sessionToken);
        return this.sfClient.getCart(session.sfContextId);
    }
    addItem(sessionToken, dto) {
        const session = this.getSession(sessionToken);
        return this.sfClient.addItem(session.sfContextId, dto);
    }
    updateItem(sessionToken, itemId, quantity) {
        const session = this.getSession(sessionToken);
        return this.sfClient.updateQuantity(session.sfContextId, itemId, quantity);
    }
    removeItem(sessionToken, itemId) {
        const session = this.getSession(sessionToken);
        return this.sfClient.removeItem(session.sfContextId, itemId);
    }
    clearCart(sessionToken) {
        const session = this.getSession(sessionToken);
        this.sfClient.clearCart(session.sfContextId);
    }
    getSession(token) {
        const session = this.sessions.get(token);
        if (!session) {
            throw new exceptions_1.SessionNotFoundException();
        }
        return session;
    }
};
exports.CartService = CartService;
exports.CartService = CartService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [salesforce_cart_client_service_1.SalesforceCartClient])
], CartService);
//# sourceMappingURL=cart.service.js.map