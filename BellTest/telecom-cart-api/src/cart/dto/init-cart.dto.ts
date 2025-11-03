import { IsOptional, IsString } from 'class-validator';

export class InitCartDto {
  @IsOptional()
  @IsString()
  customerId?: string;
}
