import { useState } from "react";
import { api } from "@/services/purchase_order/purchase-order.services";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function CreateInventoryLot() {
  const [form, setForm] = useState({
    purchaseOrderId: "",
    itemId: "",
    lotNumber: "",
    qty: 0,
  });

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit() {
    const purchaseOrderId = Number(form.purchaseOrderId);
    const itemId = Number(form.itemId);
    setError(null);
    setSuccess(false);

    if (!form.lotNumber || form.qty <= 0) {
      setError("Lot number and qty required");
      return;
    }

    try {
      await api.insertInventoryLot(purchaseOrderId, itemId, {
        lotNumber: form.lotNumber,
        qty: Number(form.qty),
      });

      setSuccess(true);
      setForm({ ...form, lotNumber: "", qty: 0 });
    } catch {
      setError("Failed to insert inventory lot");
    }
  }

  if (error) return <p>{error}</p>;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold mb-2">Add Item</h2>

        <div className="flex gap-2">
          <Input
            placeholder="Purchase Order ID"
            value={form.purchaseOrderId}
            onChange={(e) =>
              setForm({ ...form, purchaseOrderId: e.target.value })
            }
          />

          <Input
            placeholder="Item ID"
            value={form.itemId}
            onChange={(e) => setForm({ ...form, itemId: e.target.value })}
          />

          <Input
            placeholder="Lot Number"
            value={form.lotNumber}
            onChange={(e) => setForm({ ...form, lotNumber: e.target.value })}
          />

          <Input
            type="number"
            min={1}
            placeholder="Qty"
            value={form.qty}
            onChange={(e) => setForm({ ...form, qty: Number(e.target.value) })}
          />
        </div>
      </div>

      <Button onClick={handleSubmit}>Save</Button>

      {error && <p className="text-red-500">{error}</p>}
      {success && <p className="text-green-500">Save</p>}
    </div>
  );
}
