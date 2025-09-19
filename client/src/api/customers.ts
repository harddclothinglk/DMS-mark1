import api from "../lib/api";
import type { Customer } from "../types/models";

export async function listCustomers(): Promise<Customer[]> {
  const { data } = await api.get<Customer[]>("/customers");
  return data;
}

export async function createCustomer(
  body: Omit<Customer, "id" | "createdAt" | "updatedAt">
) {
  const { data } = await api.post<Customer>("/customers", body as any);
  return data;
}

export async function updateCustomer(id: string, patch: Partial<Customer>) {
  const { data } = await api.patch<Customer>(`/customers/${id}`, patch);
  return data;
}

export async function deleteCustomer(id: string) {
  await api.delete(`/customers/${id}`);
}
