import { IsArray, IsNumber, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateItemDto {
  @IsString()
  itemCode: string;
  @IsString()
  itemName: string;
  @IsNumber()
  qty: number;
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateInventoryLot)
  inventoryLots: CreateInventoryLot[];
}

export class UpdatePurchaseOrderDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateItemDto)
  items: UpdateItemDto[];
}

export class CreateInventoryLot {
  @IsString()
  lotNumber: string;
  @IsNumber()
  qty: number;
}
