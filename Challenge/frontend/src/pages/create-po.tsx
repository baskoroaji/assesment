import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useState } from "react";
import type {
    CreatePurchaseOrderItem,
} from "@/services/purchase_order/purchase-order.interfaces";
import { api } from "@/services/purchase_order/purchase-order.services";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function CreatePurchaseOrder() {
  const [formData, setFormData] = useState<CreatePurchaseOrderItem>({
    itemName: "",
    itemCode: "",
    qty: 0,
  });
  const [tableData, setTableData] = useState<CreatePurchaseOrderItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  function handleAdd() {
    if (!formData.itemCode || !formData.itemName || formData.qty <= 0) {
      setError("Please fill the fields");
      return;
    }

    setTableData((prev) => [...prev, formData]);

    setFormData({ itemCode: "", itemName: "", qty: 1 });
    setError(null);
  }

  async function handleSave() {
    if (tableData.length === 0) return;

    try {
      await api.createPurchaseOrder({
        items: tableData,
      });
      setTableData([]);
    } catch (err) {
      setError(`failed ${err} `);
    }
  }

  if (error) return <p>{error}</p>;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold mb-2">Add Item</h2>

        <div className="flex gap-2">
          <Input
            placeholder="ItemCode"
            value={formData.itemCode}
            onChange={(e) =>
              setFormData({ ...formData, itemCode: e.target.value })
            }
          />

          <Input
            placeholder="ItemName"
            value={formData.itemName}
            onChange={(e) =>
              setFormData({ ...formData, itemName: e.target.value })
            }
          />

          <Input
            type="number"
            min={1}
            className="w-24"
            value={formData.qty}
            onChange={(e) =>
              setFormData({
                ...formData,
                qty: Number(e.target.value),
              })
            }
          />

          <Button onClick={handleAdd}>Add</Button>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-2">Items</h2>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ItemCode</TableHead>
              <TableHead>ItemName</TableHead>
              <TableHead>Qty</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {tableData.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="text-center text-muted-foreground"
                >
                  No items
                </TableCell>
              </TableRow>
            ) : (
              tableData.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{item.itemCode}</TableCell>
                  <TableCell>{item.itemName}</TableCell>
                  <TableCell>{item.qty}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <div>
        <Button disabled={tableData.length === 0} onClick={handleSave}>
          Save
        </Button>
      </div>

      {error && <p className="text-red-500">{error}</p>}
    </div>
  );
}
