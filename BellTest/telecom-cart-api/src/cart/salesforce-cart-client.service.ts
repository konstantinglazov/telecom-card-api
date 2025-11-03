import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { Cart, CartItem } from './cart.model';
import { ContextExpiredException, ItemNotFoundException } from './exceptions';
import { AddItemDto } from './dto/add-item.dto';

interface MockContext {
  id: string;
  customerId?: string;
  expiresAt: Date;
}

@Injectable()
export class SalesforceCartClient {
  private contexts = new Map<string, MockContext>();
  private carts = new Map<string, CartItem[]>();
  private itemCounter = 0;

  createContext(customerId?: string): { id: string; expiresAt: Date } {
    const id = `sf_${uuidv4()}`;
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes

    this.contexts.set(id, { id, customerId, expiresAt });
    this.carts.set(id, []);

    return { id, expiresAt };
  }

  getCart(contextId: string): Cart {
    this.checkExpiry(contextId);
    const items = this.carts.get(contextId) || [];
    return this.buildCart(contextId, items);
  }

  addItem(contextId: string, dto: AddItemDto): Cart {
    this.checkExpiry(contextId);

    const items = this.carts.get(contextId) || [];
    const itemId = `item_${String(++this.itemCounter).padStart(3, '0')}`;

    const newItem: CartItem = {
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

  updateQuantity(contextId: string, itemId: string, quantity: number): Cart {
    this.checkExpiry(contextId);

    const items = this.carts.get(contextId) || [];
    const item = items.find((i) => i.id === itemId);

    if (!item) {
      throw new ItemNotFoundException();
    }

    item.quantity = quantity;
    this.carts.set(contextId, items);

    return this.buildCart(contextId, items);
  }

  removeItem(contextId: string, itemId: string): Cart {
    this.checkExpiry(contextId);

    const items = this.carts.get(contextId) || [];
    const index = items.findIndex((i) => i.id === itemId);

    if (index === -1) {
      throw new ItemNotFoundException();
    }

    items.splice(index, 1);
    this.carts.set(contextId, items);

    return this.buildCart(contextId, items);
  }

  clearCart(contextId: string): void {
    this.checkExpiry(contextId);
    this.carts.set(contextId, []);
  }

  private checkExpiry(contextId: string): void {
    const context = this.contexts.get(contextId);
    if (!context) {
      throw new ContextExpiredException();
    }
    if (new Date() > context.expiresAt) {
      throw new ContextExpiredException();
    }
  }

  private buildCart(contextId: string, items: CartItem[]): Cart {
    const context = this.contexts.get(contextId);
    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
    const tax = Math.round(subtotal * 0.13 * 100) / 100; // 13% tax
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
}
