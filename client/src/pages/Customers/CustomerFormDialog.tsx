import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Stack,
} from "@mui/material";
import { useEffect, useState } from "react";

export type CustomerForm = {
  name: string;
  email: string;
  phone?: string;
  line1?: string;
  city?: string;
  country?: string;
};

const DEFAULTS: CustomerForm = {
  name: "",
  email: "",
  phone: "",
  line1: "",
  city: "",
  country: "LK",
};

export default function CustomerFormDialog({
  open,
  onClose,
  onSubmit,
  initial,
  title = "New Customer",
  submitLabel = "Create",
}: {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: CustomerForm) => void;
  initial?: Partial<CustomerForm>;
  title?: string;
  submitLabel?: string;
}) {
  const [form, setForm] = useState<CustomerForm>({
    ...DEFAULTS,
    ...(initial || {}),
  });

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
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <TextField
            label="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <TextField
            label="Address line 1"
            value={form.line1}
            onChange={(e) => setForm({ ...form, line1: e.target.value })}
          />
          <Stack direction="row" spacing={2}>
            <TextField
              label="City"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              fullWidth
            />
            <TextField
              label="Country"
              value={form.country}
              onChange={(e) => setForm({ ...form, country: e.target.value })}
              sx={{ width: 120 }}
            />
          </Stack>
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
