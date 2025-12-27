export interface InventoryLot {
  id: number;
  lotNumber: string;
  qty: number;
  purchaseOrderItemId: number;
}

export interface PurchaseOrderItem {
  id: number;
  itemCode: string;
  itemName: string;
  qty: number;
  purchaseOrderId: number;
  inventoryLots: InventoryLot[];
}

export interface PurchaseOrder {
  id: number;
  status: 'PENDING_APPROVAL' | 'PENDING_RECEIVED' | 'RECEIVED'| 'REJECTED';
  createdAt: string;
  items: PurchaseOrderItem[];
}

export interface CreateInventoryLotDto {
  lotNumber: string;
  qty: number;
}

export interface CreatePurchaseOrderItem{
    itemCode: string;
    itemName: string;
    qty: number
}

export interface CreatePurchaseOrder{
    items: CreatePurchaseOrderItem[]
}

