import api from "../lib/api";
import type { Order } from "../types/models";

export async function listOrders(): Promise<Order[]> {
  const { data } = await api.get<Order[]>("/orders");
  return data;
}
export async function updateOrderStatus(id: string, status: string) {
  const { data } = await api.patch<Order>(`/orders/${id}/status`, { status });
  return data;
}
