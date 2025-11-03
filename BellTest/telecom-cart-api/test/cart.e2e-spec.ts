import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';

interface CartResponse {
  sessionToken: string;
  cart: {
    id: string;
    items: any[];
    subtotal: number;
    tax: number;
    total: number;
    expiresAt: string;
  };
}

interface Cart {
  id: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  expiresAt: string;
}

interface CartItem {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  type: string;
}

describe('Cart API (e2e)', () => {
  let app: INestApplication;
  let sessionToken: string;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api/v1');
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
  });

  afterAll(async () => {
    if (app) {
      await app.close();
    }
  });

  describe('POST /api/v1/cart/init', () => {
    it('should initialize a new cart', async () => {
      const response = await request(app.getHttpServer())
        .post('/api/v1/cart/init')
        .send({ customerId: 'CUST-123' })
        .expect(201);

      const cartResponse = response.body as CartResponse;
      expect(cartResponse.sessionToken).toBeDefined();
      expect(cartResponse.cart).toBeDefined();
      expect(cartResponse.cart.items).toEqual([]);
      expect(cartResponse.cart.subtotal).toBe(0);
      expect(cartResponse.cart.tax).toBe(0);
      expect(cartResponse.cart.total).toBe(0);

      // Save token for subsequent tests
      sessionToken = cartResponse.sessionToken;
    });

    it('should initialize cart without customerId', async () => {
      const response = await request(app.getHttpServer())
        .post('/api/v1/cart/init')
        .send({})
        .expect(201);

      const cartResponse = response.body as CartResponse;
      expect(cartResponse.sessionToken).toBeDefined();
      expect(cartResponse.cart.items).toEqual([]);
    });
  });

  describe('POST /api/v1/cart/items', () => {
    it('should add item to cart', async () => {
      const response = await request(app.getHttpServer())
        .post('/api/v1/cart/items')
        .set('x-session-token', sessionToken)
        .send({
          productId: 'PROD-IPHONE15',
          productName: 'iPhone 15 Pro',
          quantity: 1,
          price: 1199.0,
          type: 'device',
        })
        .expect(201);

      const cart = response.body as Cart;
      expect(cart.items).toHaveLength(1);
      expect(cart.items[0].productId).toBe('PROD-IPHONE15');
      expect(cart.items[0].quantity).toBe(1);
      expect(cart.items[0].price).toBe(1199.0);
      expect(cart.subtotal).toBe(1199.0);
      expect(cart.tax).toBeGreaterThan(0); // 13% tax
    });

    it('should add multiple items to cart', async () => {
      const response = await request(app.getHttpServer())
        .post('/api/v1/cart/items')
        .set('x-session-token', sessionToken)
        .send({
          productId: 'PROD-PLAN-UNLIMITED',
          productName: 'Unlimited 5G Plan',
          quantity: 1,
          price: 85.0,
          type: 'plan',
        })
        .expect(201);

      const cart = response.body as Cart;
      expect(cart.items).toHaveLength(2);
    });

    it('should fail without session token', async () => {
      await request(app.getHttpServer())
        .post('/api/v1/cart/items')
        .send({
          productId: 'PROD-TEST',
          productName: 'Test',
          quantity: 1,
          price: 100,
          type: 'device',
        })
        .expect(401);
    });

    it('should fail with invalid quantity', async () => {
      await request(app.getHttpServer())
        .post('/api/v1/cart/items')
        .set('x-session-token', sessionToken)
        .send({
          productId: 'PROD-TEST',
          productName: 'Test',
          quantity: 0, // Invalid: must be >= 1
          price: 100,
          type: 'device',
        })
        .expect(400);
    });

    it('should fail with invalid type', async () => {
      await request(app.getHttpServer())
        .post('/api/v1/cart/items')
        .set('x-session-token', sessionToken)
        .send({
          productId: 'PROD-TEST',
          productName: 'Test',
          quantity: 1,
          price: 100,
          type: 'invalid-type', // Invalid type
        })
        .expect(400);
    });
  });

  describe('GET /api/v1/cart', () => {
    it('should get cart', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/v1/cart')
        .set('x-session-token', sessionToken)
        .expect(200);

      const cart = response.body as Cart;
      expect(cart.items).toBeDefined();
      expect(cart.items.length).toBeGreaterThan(0);
    });

    it('should fail without session token', async () => {
      await request(app.getHttpServer()).get('/api/v1/cart').expect(401);
    });

    it('should fail with invalid session token', async () => {
      await request(app.getHttpServer())
        .get('/api/v1/cart')
        .set('x-session-token', 'invalid-token')
        .expect(401);
    });
  });

  describe('PATCH /api/v1/cart/items/:itemId', () => {
    let itemId: string;

    beforeAll(async () => {
      // Get the first item's ID
      const response = await request(app.getHttpServer())
        .get('/api/v1/cart')
        .set('x-session-token', sessionToken)
        .expect(200);

      const cart = response.body as Cart;
      itemId = cart.items[0].id;
    });

    it('should update item quantity', async () => {
      const response = await request(app.getHttpServer())
        .patch(`/api/v1/cart/items/${itemId}`)
        .set('x-session-token', sessionToken)
        .send({ quantity: 2 })
        .expect(200);

      const cart = response.body as Cart;
      const updatedItem = cart.items.find((item) => item.id === itemId);
      expect(updatedItem?.quantity).toBe(2);
    });

    it('should fail with invalid quantity', async () => {
      await request(app.getHttpServer())
        .patch(`/api/v1/cart/items/${itemId}`)
        .set('x-session-token', sessionToken)
        .send({ quantity: 0 })
        .expect(400);
    });

    it('should fail with non-existent item', async () => {
      await request(app.getHttpServer())
        .patch('/api/v1/cart/items/non-existent-item')
        .set('x-session-token', sessionToken)
        .send({ quantity: 2 })
        .expect(404);
    });
  });

  describe('DELETE /api/v1/cart/items/:itemId', () => {
    let itemId: string;

    beforeAll(async () => {
      // Get the last item's ID
      const response = await request(app.getHttpServer())
        .get('/api/v1/cart')
        .set('x-session-token', sessionToken)
        .expect(200);

      const cart = response.body as Cart;
      itemId = cart.items[cart.items.length - 1].id;
    });

    it('should remove item from cart', async () => {
      const response = await request(app.getHttpServer())
        .delete(`/api/v1/cart/items/${itemId}`)
        .set('x-session-token', sessionToken)
        .expect(200);

      const cart = response.body as Cart;
      const removedItem = cart.items.find((item) => item.id === itemId);
      expect(removedItem).toBeUndefined();
    });

    it('should fail with non-existent item', async () => {
      await request(app.getHttpServer())
        .delete('/api/v1/cart/items/non-existent-item')
        .set('x-session-token', sessionToken)
        .expect(404);
    });
  });

  describe('DELETE /api/v1/cart', () => {
    it('should clear all items from cart', async () => {
      await request(app.getHttpServer())
        .delete('/api/v1/cart')
        .set('x-session-token', sessionToken)
        .expect(204);

      // Verify cart is empty
      const response = await request(app.getHttpServer())
        .get('/api/v1/cart')
        .set('x-session-token', sessionToken)
        .expect(200);

      const cart = response.body as Cart;
      expect(cart.items).toEqual([]);
    });
  });
});
