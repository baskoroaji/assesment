import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { PurchaseOrderService } from './purchase-order.service';
import { CreatePurchaseOrderDto } from './dto/create-purchase-order.dto';
import { CreateInventoryLot } from './dto/update-inventory-lot.dto';
@Controller('purchase-order')
export class PurchaseOrderController {
  constructor(private purchaseOrderService: PurchaseOrderService) {}
  @Post()
  create(@Body() dto: CreatePurchaseOrderDto) {
    return this.purchaseOrderService.create(dto);
  }

  @Get()
  getPurchaseOrder() {
    return this.purchaseOrderService.getPurchaseOrder();
  }

  @Get('inventory-lot')
  getPurchaseOrderAndInventoryLots() {
    return this.purchaseOrderService.getPurchaseOrderAndInventoryLot();
  }

  @Get(':id')
  getPurchaseOrderById(@Param('id', ParseIntPipe) id: number) {
    return this.purchaseOrderService.getPurchaseOrderById(id);
  }

  @Patch('approve/:id')
  approve(@Param('id', ParseIntPipe) id: number) {
    return this.purchaseOrderService.approve(id);
  }

  @Patch('rejected/:id')
  rejected(@Param('id', ParseIntPipe) id: number) {
    return this.purchaseOrderService.rejected(id);
  }

  @Post(':id/items/:itemId/lots')
  createLots(
    @Param('id', ParseIntPipe) purchaseOrderId: number,
    @Param('itemId', ParseIntPipe) itemId: number,
    @Body() dto: CreateInventoryLot,
  ) {
    return this.purchaseOrderService.insertInventoryLot(
      purchaseOrderId,
      itemId,
      dto,
    );
  }
}
