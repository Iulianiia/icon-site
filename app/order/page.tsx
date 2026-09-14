"use client";

import { useOrder } from "@/context/OrderContext";
import Link from "next/link";

export default function OrdersPage() {
  const { orders, removeOrder } = useOrder();

  if (orders.length === 0) {
    return <p className="text-center mt-10">You don't have any saved orders yet.</p>;
  }

  return (
    <main className="max-w-3xl mx-auto my-10">
      <h1 className="text-3xl font-bold mb-6">My orders</h1>

      <div className="flex flex-col gap-4">
        {orders.map((o) => (
          <div key={o.id} className="border rounded-lg p-4 flex justify-between items-center">
            <div>
              <p className="font-bold">{o.category?.name}</p>
              <p className="text-sm">Size: {o.size?.label} · ${o.total}</p>
              <p className="text-xs opacity-70">
                {new Date(o.createdAt).toLocaleString()}
              </p>
            </div>
            <div className="flex gap-2">
            {o.status !== "submitted"  && (
             <Link href={`/order/edit/${o.id}`}>
              <button className="px-3 py-1 border rounded">Open</button>
            </Link>
            )}
              <button
                onClick={() => removeOrder(o.id)}
                className="px-3 py-1 border rounded text-red-600"
              >
                Delete
              </button>
              <span
                className={`px-3 py-1 border rounded text-sm font-medium ${
                  o.status === "submitted"
                    ? "bg-green-200"
                    : o.status === "checked_out"
                    ? "bg-yellow-200"
                    : "bg-gray-200"
                }`}
              >
                {o.status === "submitted"
                  ? "Submitted"
                  : o.status === "checked_out"
                  ? "Checked out"
                  : "Draft"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}