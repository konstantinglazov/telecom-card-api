import { IsString, IsInt, IsNumber, IsEnum, Min, Max } from 'class-validator';

export class AddItemDto {
  @IsString()
  productId: string;

  @IsString()
  productName: string;

  @IsInt()
  @Min(1)
  @Max(10)
  quantity: number;

  @IsNumber()
  @Min(0.01)
  price: number;

  @IsEnum(['device', 'plan', 'addon'])
  type: 'device' | 'plan' | 'addon';
}
