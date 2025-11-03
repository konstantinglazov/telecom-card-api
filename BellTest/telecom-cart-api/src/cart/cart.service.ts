import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { Cart, SessionContext } from './cart.model';
import { SalesforceCartClient } from './salesforce-cart-client.service';
import { SessionNotFoundException } from './exceptions';
import { AddItemDto } from './dto/add-item.dto';

@Injectable()
export class CartService {
  private sessions = new Map<string, SessionContext>();

  constructor(private sfClient: SalesforceCartClient) {}

  initCart(customerId?: string): { sessionToken: string; cart: Cart } {
    const sessionToken = uuidv4();
    const sfContext = this.sfClient.createContext(customerId);

    const session: SessionContext = {
      sessionToken,
      sfContextId: sfContext.id,
      customerId,
      expiresAt: sfContext.expiresAt,
    };

    this.sessions.set(sessionToken, session);

    const cart = this.sfClient.getCart(sfContext.id);
    return { sessionToken, cart };
  }

  getCart(sessionToken: string): Cart {
    const session = this.getSession(sessionToken);
    return this.sfClient.getCart(session.sfContextId);
  }

  addItem(sessionToken: string, dto: AddItemDto): Cart {
    const session = this.getSession(sessionToken);
    return this.sfClient.addItem(session.sfContextId, dto);
  }

  updateItem(sessionToken: string, itemId: string, quantity: number): Cart {
    const session = this.getSession(sessionToken);
    return this.sfClient.updateQuantity(session.sfContextId, itemId, quantity);
  }

  removeItem(sessionToken: string, itemId: string): Cart {
    const session = this.getSession(sessionToken);
    return this.sfClient.removeItem(session.sfContextId, itemId);
  }

  clearCart(sessionToken: string): void {
    const session = this.getSession(sessionToken);
    this.sfClient.clearCart(session.sfContextId);
  }

  private getSession(token: string): SessionContext {
    const session = this.sessions.get(token);
    if (!session) {
      throw new SessionNotFoundException();
    }
    return session;
  }
}
