import { Cart } from './cart.model';
import { SalesforceCartClient } from './salesforce-cart-client.service';
import { AddItemDto } from './dto/add-item.dto';
export declare class CartService {
    private sfClient;
    private sessions;
    constructor(sfClient: SalesforceCartClient);
    initCart(customerId?: string): {
        sessionToken: string;
        cart: Cart;
    };
    getCart(sessionToken: string): Cart;
    addItem(sessionToken: string, dto: AddItemDto): Cart;
    updateItem(sessionToken: string, itemId: string, quantity: number): Cart;
    removeItem(sessionToken: string, itemId: string): Cart;
    clearCart(sessionToken: string): void;
    private getSession;
}
