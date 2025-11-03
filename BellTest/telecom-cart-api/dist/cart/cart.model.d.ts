export interface Cart {
    id: string;
    items: CartItem[];
    subtotal: number;
    tax: number;
    total: number;
    expiresAt: Date;
}
export interface CartItem {
    id: string;
    productId: string;
    productName: string;
    quantity: number;
    price: number;
    type: 'device' | 'plan' | 'addon';
}
export interface SessionContext {
    sessionToken: string;
    sfContextId: string;
    customerId?: string;
    expiresAt: Date;
}
