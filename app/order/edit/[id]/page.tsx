"use client";

import { useParams } from "next/navigation";
import { useOrder } from "@/context/OrderContext";
import OrderForm from "../../OrderForm";

export default function EditOrderPage() {
  const params = useParams<{ id?: string }>();
  const { getOrder } = useOrder();

  const order = params?.id ? getOrder(params.id) : undefined;

  if (!order) {
    return <div>Order not found</div>;
  }

  return <OrderForm category={order.category} initialOrder={order} />;
}