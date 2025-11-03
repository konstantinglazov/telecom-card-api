import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Headers,
  HttpCode,
} from '@nestjs/common';
import { CartService } from './cart.service';
import { InitCartDto } from './dto/init-cart.dto';
import { AddItemDto } from './dto/add-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Post('init')
  initCart(@Body() dto: InitCartDto) {
    return this.cartService.initCart(dto.customerId);
  }

  @Get()
  getCart(@Headers('x-session-token') token: string) {
    return this.cartService.getCart(token);
  }

  @Post('items')
  addItem(@Headers('x-session-token') token: string, @Body() dto: AddItemDto) {
    return this.cartService.addItem(token, dto);
  }

  @Patch('items/:itemId')
  updateItem(
    @Headers('x-session-token') token: string,
    @Param('itemId') itemId: string,
    @Body() dto: UpdateItemDto,
  ) {
    return this.cartService.updateItem(token, itemId, dto.quantity);
  }

  @Delete('items/:itemId')
  removeItem(
    @Headers('x-session-token') token: string,
    @Param('itemId') itemId: string,
  ) {
    return this.cartService.removeItem(token, itemId);
  }

  @Delete()
  @HttpCode(204)
  clearCart(@Headers('x-session-token') token: string) {
    return this.cartService.clearCart(token);
  }
}
