import api from "../lib/api";
import type { Product } from "../types/models";

export async function listProducts(): Promise<Product[]> {
  const { data } = await api.get<Product[]>("/products");
  return data;
}
export async function createProduct(
  payload: Omit<Product, "id" | "createdAt" | "updatedAt">
) {
  const { data } = await api.post<Product>("/products", payload as any);
  return data;
}
export async function updateProduct(id: string, patch: Partial<Product>) {
  const { data } = await api.patch<Product>(`/products/${id}`, patch);
  return data;
}
export async function deleteProduct(id: string) {
  await api.delete(`/products/${id}`);
}
