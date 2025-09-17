import { useEffect, useState } from "react";
import api from "../lib/api";
import type { Product } from "../types/models";

export default function Products() {
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;
    (async () => {
      try {
        setLoading(true);
        const res = await api.get<Product[]>("/products");
        if (!ignore) setItems(res.data);
      } catch (e: any) {
        setErr(e?.response?.data?.error ?? e.message);
      } finally {
        setLoading(false);
      }
    })();
    return () => {
      ignore = true;
    };
  }, []);

  if (loading) return <div style={{ padding: 16 }}>Loading…</div>;
  if (err)
    return <div style={{ padding: 16, color: "crimson" }}>Error: {err}</div>;

  return (
    <div style={{ padding: 16 }}>
      <h2>Products</h2>
      {items.length === 0 ? (
        <div>No products yet</div>
      ) : (
        <ul>
          {items.map((p) => (
            <li key={p.id}>
              {p.name} — {p.sku} — {(p.price / 100).toFixed(2)} {p.currency} —
              stock: {p.stock}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
