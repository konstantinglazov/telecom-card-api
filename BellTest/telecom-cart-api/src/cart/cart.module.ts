import { Module } from '@nestjs/common';
import { CartController } from './cart.controller';
import { CartService } from './cart.service';
import { SalesforceCartClient } from './salesforce-cart-client.service';

@Module({
  controllers: [CartController],
  providers: [CartService, SalesforceCartClient],
})
export class CartModule {}
