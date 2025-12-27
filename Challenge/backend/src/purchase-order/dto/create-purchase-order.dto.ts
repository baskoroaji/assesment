import { IsArray, IsNumber, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class CreateItemDto {
  @IsString()
  itemCode: string;
  @IsString()
  itemName: string;
  @IsNumber()
  qty: number;
}

export class CreatePurchaseOrderDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateItemDto)
  items: CreateItemDto[];
}
