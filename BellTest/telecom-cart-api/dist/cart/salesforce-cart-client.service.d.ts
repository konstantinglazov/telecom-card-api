import { Cart } from './cart.model';
import { AddItemDto } from './dto/add-item.dto';
export declare class SalesforceCartClient {
    private contexts;
    private carts;
    private itemCounter;
    createContext(customerId?: string): {
        id: string;
        expiresAt: Date;
    };
    getCart(contextId: string): Cart;
    addItem(contextId: string, dto: AddItemDto): Cart;
    updateQuantity(contextId: string, itemId: string, quantity: number): Cart;
    removeItem(contextId: string, itemId: string): Cart;
    clearCart(contextId: string): void;
    private checkExpiry;
    private buildCart;
}
