import { Test, TestingModule } from '@nestjs/testing';
import { CartController } from './cart.controller';
import { CartService } from './cart.service';

describe('CartController', () => {
  let controller: CartController;
  let cartService: CartService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CartController],
      providers: [
        {
          provide: CartService,
          useValue: {
            initCart: jest
              .fn()
              .mockResolvedValue({ sessionToken: 'token', cart: {} }),
            getCart: jest.fn().mockResolvedValue({}),
            addItem: jest.fn().mockResolvedValue({}),
            updateItem: jest.fn().mockResolvedValue({}),
            removeItem: jest.fn().mockResolvedValue({}),
            clearCart: jest.fn().mockResolvedValue(undefined),
          },
        },
      ],
    }).compile();

    controller = module.get<CartController>(CartController);
    cartService = module.get<CartService>(CartService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should call initCart with correct customerId', async () => {
    const dto = { customerId: '123' };
    await controller.initCart(dto);
    expect(cartService.initCart).toHaveBeenCalledWith('123');
  });

  it('should call getCart with correct token', async () => {
    const token = 'token';
    await controller.getCart(token);
    expect(cartService.getCart).toHaveBeenCalledWith(token);
  });

  it('should call addItem with token and dto', async () => {
    const token = 'token';
    const dto = { productId: 'p1', quantity: 1 };
    await controller.addItem(token, dto);
    expect(cartService.addItem).toHaveBeenCalledWith(token, dto);
  });

  it('should call updateItem with token, itemId, and quantity', async () => {
    const token = 'token';
    const itemId = 'item1';
    const dto = { quantity: 3 };
    await controller.updateItem(token, itemId, dto);
    expect(cartService.updateItem).toHaveBeenCalledWith(token, itemId, dto.quantity);
  });

  it('should call removeItem with token and itemId', async () => {
    const token = 'token';
    const itemId = 'item1';
    await controller.removeItem(token, itemId);
    expect(cartService.removeItem).toHaveBeenCalledWith(token, itemId);
  });

  it('should call clearCart with token', async () => {
    const token = 'token';
    await controller.clearCart(token);
    expect(cartService.clearCart).toHaveBeenCalledWith(token);
  });
});
