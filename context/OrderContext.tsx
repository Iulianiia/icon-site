"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Order = {
  id: string;
  category: any;
  icon: string | null;
  size: any;
  nimbus: any;
  background: any;
  polya: any;
  board: any;
  embossing: string[];
  isDefault: boolean;
  message: string;
  photoName: string | null;
  total: number;
  createdAt: string;
  status?: "draft" | "checked_out" | "submitted";
};



type OrderContextType = {
  orders: Order[];
  order: Order | null;
  saveOrder: (order: Order) => void;
  updateOrder: (id: string, patch: Partial<Order>) => void;
  removeOrder: (id: string) => void;
  getOrder: (id: string) => Order | undefined;
};

const OrderContext = createContext<OrderContextType | undefined>(undefined);
const STORAGE_KEY = "saved_orders";

const DEFAULT_OPTION = { label: "default", price: 0 };

function applyDefaults(order: Order): Order {
  if (!order.isDefault) return order;
  return {
    ...order,
    nimbus: DEFAULT_OPTION,
    background: DEFAULT_OPTION,
    polya: DEFAULT_OPTION,
    board: DEFAULT_OPTION,
    embossing: ["default"],
  };
}

export function OrderProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);

  // читаємо з localStorage при завантаженні
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setOrders(JSON.parse(raw));
    } catch (e) {
      console.error("Failed to load orders", e);
    }
  }, []);

  const persist = (next: Order[]) => {
    setOrders(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const saveOrder = (newOrder: Order) => {
    const next = [...orders, applyDefaults(newOrder)];
    persist(next);
  };

  const removeOrder = (id: string) => {
    persist(orders.filter((o) => o.id !== id));
  };

  const getOrder = (id: string) => orders.find((o) => o.id === id);

  const order = orders[orders.length - 1] ?? null;
  const updateOrder = (id: string, patch: Partial<Order>) => {
  const next = orders.map((o) =>
      o.id === id ? applyDefaults({ ...o, ...patch }) : o
    );
    persist(next);
  };
  return (
    <OrderContext.Provider  value={{ orders, order, saveOrder, updateOrder, removeOrder, getOrder }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error("useOrder must be used within OrderProvider");
  return ctx;
}