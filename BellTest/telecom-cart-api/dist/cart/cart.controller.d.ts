import { CartService } from './cart.service';
import { InitCartDto } from './dto/init-cart.dto';
import { AddItemDto } from './dto/add-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
export declare class CartController {
    private readonly cartService;
    constructor(cartService: CartService);
    initCart(dto: InitCartDto): {
        sessionToken: string;
        cart: import("./cart.model").Cart;
    };
    getCart(token: string): import("./cart.model").Cart;
    addItem(token: string, dto: AddItemDto): import("./cart.model").Cart;
    updateItem(token: string, itemId: string, dto: UpdateItemDto): import("./cart.model").Cart;
    removeItem(token: string, itemId: string): import("./cart.model").Cart;
    clearCart(token: string): void;
}
