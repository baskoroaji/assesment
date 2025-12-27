import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreatePurchaseOrderDto } from './dto/create-purchase-order.dto';
import { CreateInventoryLot } from './dto/update-inventory-lot.dto';

@Injectable()
export class PurchaseOrderService {
  constructor(private prisma: PrismaService) {}

  getPurchaseOrder() {
    return this.prisma.purchaseOrder.findMany({
      include: {
        items: true,
      },
    });
  }
  getPurchaseOrderById(id: number) {
    return this.prisma.purchaseOrder.findUnique({
      where: {
        id,
      },
      include: {
        items: true,
      },
    });
  }

  getPurchaseOrderAndInventoryLot() {
    return this.prisma.purchaseOrderItems.findMany({
      include: {
        inventoryLots: true
      },
    });
  }

  async create(createDto: CreatePurchaseOrderDto) {
    return await this.prisma.purchaseOrder.create({
      data: {
        items: {
          create: createDto.items,
        },
      },
      include: {
        items: true,
      },
    });
  }

  async approve(id: number) {
    return this.prisma.purchaseOrder.update({
      where: {
        id,
      },
      data: {
        status: 'PENDING_RECIEVED',
      },
    });
  }

  async rejected(id: number) {
    return this.prisma.purchaseOrder.update({
      where: {
        id,
      },
      data: {
        status: 'REJECTED',
      },
    });
  }

  async insertInventoryLot(
    purchaseOrderId: number,
    itemId: number,
    dto: CreateInventoryLot,
  ) {
    const items = await this.prisma.purchaseOrderItems.findFirst({
      where: {
        id: itemId,
        purchaseOrderId: purchaseOrderId,
      },
      include: {
        inventoryLots: true,
        purchaseOrder: true,
      },
    });

    if (!items) {
      throw new NotFoundException();
    }

    const existingQty = items.inventoryLots.reduce(
      (sum, lot) => sum + lot.qty,
      0,
    );
    const totalQty = existingQty + dto.qty;

    if (totalQty > items.qty) {
      throw new BadRequestException('exceeds order items qty');
    }

    await this.prisma.purchaseOrderItems.update({
      where: { id: itemId },
      data: {
        inventoryLots: {
          create: { ...dto },
        },
      },
    });
    await this.prisma.purchaseOrder.update({
      where: { id: purchaseOrderId },
      data: {
        status: 'RECEIVED',
      },
    });
    return this.prisma.purchaseOrder.findUnique({
      where: { id: purchaseOrderId },
      include: {
        items: {
          include: {
            inventoryLots: true,
          },
        },
      },
    });
  }
}
