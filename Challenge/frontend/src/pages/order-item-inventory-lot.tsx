import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useEffect, useState } from "react";
import type { PurchaseOrderItem } from "@/services/purchase_order/purchase-order.interfaces";
import { api } from "@/services/purchase_order/purchase-order.services";


export function OrderItemInventoryLot() {
  const [tableData, setTableData] = useState<PurchaseOrderItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() =>  {const fetchOrdersAndInventory = async () => {
      try {
        const data = await api.getPurchaseOrderAndInventoryLot();
        setTableData(data);
      } catch (err) {
        setError(`error ${err}`);
      }
    };

    fetchOrdersAndInventory();
  },
   []);

  if (error) return <p>{error}</p>;

  return (
    
    <div>
        <Table>
      <TableHeader>
        <TableRow>
          <TableHead>ID</TableHead>
          <TableHead>ItemCode</TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Items</TableHead>
          <TableHead>Total</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {tableData.map((po) => (
          <TableRow key={po.id}>
            <TableCell>{po.id}</TableCell>

            <TableCell>
              {po.itemCode}
            </TableCell>

            <TableCell>
              {po.itemName}
            </TableCell>

            <TableCell>
              {po.inventoryLots.length === 0 ? (
                <span className="text-muted-foreground">No items</span>
              ) : (
                <ul className="space-y-1">
                  {po.inventoryLots.map((item) => (
                    <li key={item.id}>
                      {item.lotNumber} — Qty {item.qty}
                    </li>
                  ))}
                </ul>
              )}
            </TableCell>
            <TableCell>
              {po.inventoryLots.reduce((sum, item) => sum + item.qty, 0)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
    </div>
  );
}


