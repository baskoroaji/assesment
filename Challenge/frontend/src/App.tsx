import { Routes, Route, Link } from "react-router-dom";
import { PurchaseOrder } from "./pages/view-po";
import { OrderItemInventoryLot } from "./pages/order-item-inventory-lot";
import { CreatePurchaseOrder } from "./pages/create-po";
import { CreateInventoryLot } from "./pages/create-inventory-lot";
// import {Login} from "./pages/login"
// import {Admin} from "./pages/approval"
// import { Cart } from "./pages/cart"
// import { OrderDetails } from "./pages/po-details"
// import Unauthorized from "./pages/unauthorized"

export default function App() {
  return (
    <div>
      <nav className="flex gap-5 p-5 m-auto">
        <Link to="/">Home</Link>
        <Link to="/order-item-inventory">Order/Inventory</Link>
        <Link to="/create-po">Create</Link>
        <Link to="/insert-inventory-lot">InsertLot</Link>
      </nav>

      <Routes>
        <Route path="/" element={<PurchaseOrder />} />
        <Route path="/order-item-inventory" element={<OrderItemInventoryLot />} />

        <Route path="/create-po" element={<CreatePurchaseOrder />} />

        <Route
          path="/insert-inventory-lot"
          element={<CreateInventoryLot />}
        />
      </Routes>
    </div>
  );
}
