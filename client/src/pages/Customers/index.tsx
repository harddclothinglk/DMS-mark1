import { useMemo, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  listCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from "../../api/customers";
import type { Customer } from "../../types/models";
import {
  Container,
  Typography,
  Box,
  Button,
  Stack,
  IconButton,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef, GridValueGetter } from "@mui/x-data-grid";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import ConfirmDialog from "../../components/ConfirmDialog";
import CustomerFormDialog, { type CustomerForm } from "./CustomerFormDialog";

export default function Customers() {
  const qc = useQueryClient();
  const {
    data = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["customers"],
    queryFn: listCustomers,
  });

  const [openCreate, setOpenCreate] = useState(false);
  const [editRow, setEditRow] = useState<Customer | null>(null);
  const [delId, setDelId] = useState<string | null>(null);

  const createMut = useMutation({
    mutationFn: (form: CustomerForm) =>
      createCustomer({
        name: form.name,
        email: form.email,
        phone: form.phone,
        addresses:
          form.line1 || form.city || form.country
            ? [
                {
                  line1: form.line1 || "",
                  city: form.city || "",
                  country: form.country || "LK",
                },
              ]
            : [],
      } as any),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["customers"] }),
  });

  const updateMut = useMutation({
    mutationFn: ({ id, form }: { id: string; form: CustomerForm }) =>
      updateCustomer(id, {
        name: form.name,
        email: form.email,
        phone: form.phone,
        addresses:
          form.line1 || form.city || form.country
            ? [
                {
                  line1: form.line1 || "",
                  city: form.city || "",
                  country: form.country || "LK",
                },
              ]
            : [],
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["customers"] }),
  });

  const delMut = useMutation({
    mutationFn: (id: string) => deleteCustomer(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["customers"] }),
  });

  // —— display helpers (Row first in v6)
  const addressGetter: GridValueGetter<Customer, string> = (_v, row) => {
    const a = row.addresses?.[0];
    if (!a) return "";
    const parts = [a.line1, a.city, a.country].filter(Boolean);
    return parts.join(", ");
    // If you want to show count: `${parts.join(", ")} (${row.addresses?.length || 0})`
  };

  const createdGetter: GridValueGetter<Customer, string> = (_v, row) =>
    row.createdAt ? new Date(Number(row.createdAt)).toLocaleString() : "";

  const updatedGetter: GridValueGetter<Customer, string> = (_v, row) =>
    row.updatedAt ? new Date(Number(row.updatedAt)).toLocaleString() : "";

  const cols: GridColDef<Customer>[] = useMemo(
    () => [
      { field: "name", headerName: "Name", flex: 1, minWidth: 160 },
      { field: "email", headerName: "Email", flex: 1, minWidth: 220 },
      { field: "phone", headerName: "Phone", width: 160 },
      {
        field: "addressDisplay",
        headerName: "Address",
        flex: 1,
        minWidth: 220,
        valueGetter: addressGetter,
      },
      {
        field: "createdAtDisplay",
        headerName: "Created",
        width: 170,
        valueGetter: createdGetter,
      },
      {
        field: "updatedAtDisplay",
        headerName: "Updated",
        width: 170,
        valueGetter: updatedGetter,
      },
      {
        field: "actions",
        headerName: "",
        width: 120,
        sortable: false,
        filterable: false,
        renderCell: (params) => (
          <Stack direction="row" spacing={0.5}>
            <IconButton
              aria-label="Edit"
              onClick={() => setEditRow(params.row)}
            >
              <EditIcon />
            </IconButton>
            <IconButton
              aria-label="Delete"
              onClick={() => setDelId(String(params.row.id))}
            >
              <DeleteIcon />
            </IconButton>
          </Stack>
        ),
      },
    ],
    [addressGetter, createdGetter, updatedGetter]
  );

  return (
    <Container sx={{ py: 3 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
        <Typography variant="h5">Customers</Typography>
        <Button
          startIcon={<AddIcon />}
          variant="contained"
          onClick={() => setOpenCreate(true)}
        >
          New Customer
        </Button>
      </Box>

      <div style={{ height: 560, width: "100%" }}>
        <DataGrid
          rows={data}
          columns={cols}
          getRowId={(r) => r.id}
          loading={isLoading}
          disableRowSelectionOnClick
        />
      </div>

      {/* Create */}
      <CustomerFormDialog
        open={openCreate}
        onClose={() => setOpenCreate(false)}
        onSubmit={(form) => {
          createMut.mutate(form);
          setOpenCreate(false);
        }}
        title="New Customer"
        submitLabel="Create"
      />

      {/* Edit */}
      <CustomerFormDialog
        open={!!editRow}
        onClose={() => setEditRow(null)}
        initial={
          editRow
            ? {
                name: editRow.name,
                email: editRow.email,
                phone: editRow.phone,
                line1: editRow.addresses?.[0]?.line1,
                city: editRow.addresses?.[0]?.city,
                country: editRow.addresses?.[0]?.country ?? "LK",
              }
            : undefined
        }
        title="Edit Customer"
        submitLabel="Save"
        onSubmit={(form) => {
          if (!editRow) return;
          updateMut.mutate({ id: editRow.id, form });
          setEditRow(null);
        }}
      />

      {/* Delete */}
      <ConfirmDialog
        open={!!delId}
        title="Delete customer?"
        message="This action cannot be undone."
        onClose={() => setDelId(null)}
        onConfirm={() => {
          if (delId) delMut.mutate(delId);
          setDelId(null);
        }}
      />

      {isError && (
        <Typography color="error" sx={{ mt: 2 }}>
          {(error as any)?.message ?? "Failed to load"}
        </Typography>
      )}
    </Container>
  );
}
