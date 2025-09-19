import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Stack,
  Switch,
  FormControlLabel,
} from "@mui/material";
import { useEffect, useState } from "react";

export type ProductForm = {
  name: string;
  sku: string;
  price: number;
  currency: string;
  stock: number;
  images: string[];
  description?: string;
  active: boolean;
};

const DEFAULTS: ProductForm = {
  name: "",
  sku: "",
  price: 0,
  currency: "LKR",
  stock: 0,
  images: [],
  description: "",
  active: true,
};

export default function ProductFormDialog({
  open,
  onClose,
  onSubmit,
  initial,
  title = "New Product",
  submitLabel = "Create",
}: {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: ProductForm) => void;
  initial?: Partial<ProductForm>;
  title?: string;
  submitLabel?: string;
}) {
  const [form, setForm] = useState<ProductForm>({
    ...DEFAULTS,
    ...(initial || {}),
  });

  // Reset form when opening or when "initial" changes (edit mode)
  useEffect(() => {
    if (open) setForm({ ...DEFAULTS, ...(initial || {}) });
  }, [open, initial]);

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField
            label="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <TextField
            label="SKU"
            value={form.sku}
            onChange={(e) => setForm({ ...form, sku: e.target.value })}
          />
          <TextField
            label={`Price (${form.currency})`}
            type="number"
            value={form.price}
            onChange={(e) =>
              setForm({ ...form, price: Number(e.target.value) })
            }
          />
          <TextField
            label="Currency"
            value={form.currency}
            onChange={(e) => setForm({ ...form, currency: e.target.value })}
          />
          <TextField
            label="Stock"
            type="number"
            value={form.stock}
            onChange={(e) =>
              setForm({ ...form, stock: Number(e.target.value) })
            }
          />
          <TextField
            label="Description"
            multiline
            minRows={2}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <FormControlLabel
            control={
              <Switch
                checked={form.active}
                onChange={(e) => setForm({ ...form, active: e.target.checked })}
              />
            }
            label="Active"
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button variant="outlined" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="contained" onClick={() => onSubmit(form)}>
          {submitLabel}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
