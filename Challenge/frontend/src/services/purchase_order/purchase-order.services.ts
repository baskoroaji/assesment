import axios from "axios"
import type { CreateInventoryLotDto, CreatePurchaseOrder, PurchaseOrder, PurchaseOrderItem } from "./purchase-order.interfaces";

const baseUrl = "http://localhost:3002/purchase-order/"
export const api = {
  getPurchaseOrders: async () => {
    const response = await axios.get<PurchaseOrder[]>(`${baseUrl}`);
    return response.data;
  },

  getPurchaseOrderById: async (id: number) => {
    const response = await axios.get<PurchaseOrder[]>(`${baseUrl}purchase-orders/${id}`);
    return response.data;
  },

   getPurchaseOrderAndInventoryLot: async () => {
    const response = await axios.get<PurchaseOrderItem[]>(`${baseUrl}inventory-lot`);
    return response.data;
  },

  insertInventoryLot: async (
    purchaseOrderId: number,
    itemId: number,
    data: CreateInventoryLotDto
  ) => {
    const response = await axios.post<PurchaseOrder>(
      `${baseUrl}${purchaseOrderId}/items/${itemId}/lots`,
      data
    );
    return response.data;
  },
  createPurchaseOrder: async (
    data: CreatePurchaseOrder
  ) => {
    const response = await axios.post<PurchaseOrder>(
      `${baseUrl}`,
      data
    );
    return response.data;
  },
  approvePurchaseOrder: async (id: number) => {
    const response = await axios.patch<PurchaseOrder>(
      `${baseUrl}approve/${id}`,
    );
    return response;
  },

  rejectedPurchaseOrder: async (id: number) => {
    const response = await axios.patch<PurchaseOrder>(
      `${baseUrl}rejected/${id}`,
    );
    return response;
  },

}
