"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalesforceCartClient = void 0;
const common_1 = require("@nestjs/common");
const uuid_1 = require("uuid");
const exceptions_1 = require("./exceptions");
let SalesforceCartClient = class SalesforceCartClient {
    contexts = new Map();
    carts = new Map();
    itemCounter = 0;
    createContext(customerId) {
        const id = `sf_${(0, uuid_1.v4)()}`;
        const expiresAt = new Date(Date.now() + 15 * 60 * 1000);
        this.contexts.set(id, { id, customerId, expiresAt });
        this.carts.set(id, []);
        return { id, expiresAt };
    }
    getCart(contextId) {
        this.checkExpiry(contextId);
        const items = this.carts.get(contextId) || [];
        return this.buildCart(contextId, items);
    }
    addItem(contextId, dto) {
        this.checkExpiry(contextId);
        const items = this.carts.get(contextId) || [];
        const itemId = `item_${String(++this.itemCounter).padStart(3, '0')}`;
        const newItem = {
            id: itemId,
            productId: dto.productId,
            productName: dto.productName,
            quantity: dto.quantity,
            price: dto.price,
            type: dto.type,
        };
        items.push(newItem);
        this.carts.set(contextId, items);
        return this.buildCart(contextId, items);
    }
    updateQuantity(contextId, itemId, quantity) {
        this.checkExpiry(contextId);
        const items = this.carts.get(contextId) || [];
        const item = items.find((i) => i.id === itemId);
        if (!item) {
            throw new exceptions_1.ItemNotFoundException();
        }
        item.quantity = quantity;
        this.carts.set(contextId, items);
        return this.buildCart(contextId, items);
    }
    removeItem(contextId, itemId) {
        this.checkExpiry(contextId);
        const items = this.carts.get(contextId) || [];
        const index = items.findIndex((i) => i.id === itemId);
        if (index === -1) {
            throw new exceptions_1.ItemNotFoundException();
        }
        items.splice(index, 1);
        this.carts.set(contextId, items);
        return this.buildCart(contextId, items);
    }
    clearCart(contextId) {
        this.checkExpiry(contextId);
        this.carts.set(contextId, []);
    }
    checkExpiry(contextId) {
        const context = this.contexts.get(contextId);
        if (!context) {
            throw new exceptions_1.ContextExpiredException();
        }
        if (new Date() > context.expiresAt) {
            throw new exceptions_1.ContextExpiredException();
        }
    }
    buildCart(contextId, items) {
        const context = this.contexts.get(contextId);
        const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const tax = Math.round(subtotal * 0.13 * 100) / 100;
        const total = Math.round((subtotal + tax) * 100) / 100;
        return {
            id: `cart_${contextId}`,
            items,
            subtotal: Math.round(subtotal * 100) / 100,
            tax,
            total,
            expiresAt: context?.expiresAt || new Date(),
        };
    }
};
exports.SalesforceCartClient = SalesforceCartClient;
exports.SalesforceCartClient = SalesforceCartClient = __decorate([
    (0, common_1.Injectable)()
], SalesforceCartClient);
//# sourceMappingURL=salesforce-cart-client.service.js.map