import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useEffect, useState } from "react";
import type { PurchaseOrder } from "@/services/purchase_order/purchase-order.interfaces";
import { api } from "@/services/purchase_order/purchase-order.services";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export function PurchaseOrder() {
  const [tableData, setTableData] = useState<PurchaseOrder[]>([]);
  const [error, setError] = useState<string | null>(null);

  const fetchOrders = async () => {
    try {
      const data = await api.getPurchaseOrders();
      setTableData(data);
    } catch (err) {
      setError(`undefined ${err}`);
    }
  };
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchOrders();
  }, []);
  const handleApproval = async (id: number) => {
    await api.approvePurchaseOrder(id);
    await fetchOrders();
  };

  const handleReject = async (id: number) => {
    await api.rejectedPurchaseOrder(id);
    await fetchOrders();
  };

  if (error) return <p>{error}</p>;

  return (
    <div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Created At</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Items</TableHead>
            <TableHead>Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {tableData.map((po) => (
            <TableRow key={po.id}>
              <TableCell>{po.id}</TableCell>

              <TableCell>{new Date(po.createdAt).toLocaleString()}</TableCell>

              <TableCell>{po.status}</TableCell>

              <TableCell>
                {po.items.length === 0 ? (
                  <span className="text-muted-foreground">No items</span>
                ) : (
                  <ul className="space-y-1">
                    {po.items.map((item) => (
                      <li key={item.id}>
                        {item.itemName} — Qty {item.qty}
                      </li>
                    ))}
                  </ul>
                )}
              </TableCell>
              {po.status === "PENDING_APPROVAL" ? (
                <TableCell>
                  <Button onClick={() => handleApproval(po.id)}>Approve</Button>
                  <Button onClick={() => handleReject(po.id)}>Rejected</Button>
                </TableCell>
              ) : (
                <br></br>
              )}
              {po.status === "PENDING_RECEIVED" ? (<Link to={`/purchase-orders/${po.id}`}>
                <Button size="sm" variant="outline">
                  Detail
                </Button>
              </Link>) : <br></br>}
              
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
