import { useMemo, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  listProducts,
  createProduct,
  deleteProduct,
  updateProduct,
} from "../../api/products";
import type { Product } from "../../types/models";
import {
  Box,
  Button,
  Container,
  IconButton,
  Typography,
  Stack,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef, GridValueGetter } from "@mui/x-data-grid";

import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import ProductFormDialog, { type ProductForm } from "./ProductFormDialog";
import ConfirmDialog from "../../components/ConfirmDialog";

export default function Products() {
  const qc = useQueryClient();
  const {
    data = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["products"],
    queryFn: listProducts,
  });

  const [openCreate, setOpenCreate] = useState(false);
  const [editRow, setEditRow] = useState<Product | null>(null);
  const [delId, setDelId] = useState<string | null>(null);

  const createMut = useMutation({
    mutationFn: (body: ProductForm) => createProduct({ ...body } as any),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["products"] }),
  });

  const updateMut = useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: Partial<Product> }) =>
      updateProduct(id, patch),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["products"] }),
  });

  const delMut = useMutation({
    mutationFn: (id: string) => deleteProduct(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["products"] }),
  });

  // —— Display helpers (Row first in v6)
  const priceGetter: GridValueGetter<Product, string> = (_v, row) =>
    `${Number(row.price ?? 0).toLocaleString()} ${row.currency}`;

  const createdGetter: GridValueGetter<Product, string> = (_v, row) =>
    row.createdAt ? new Date(Number(row.createdAt)).toLocaleString() : "";

  const updatedGetter: GridValueGetter<Product, string> = (_v, row) =>
    row.updatedAt ? new Date(Number(row.updatedAt)).toLocaleString() : "";

  const cols: GridColDef<Product>[] = useMemo(
    () => [
      { field: "name", headerName: "Name", flex: 1, minWidth: 160 },
      { field: "sku", headerName: "SKU", width: 140 },
      {
        field: "priceDisplay",
        headerName: "Price",
        width: 140,
        valueGetter: priceGetter,
      },
      { field: "currency", headerName: "Currency", width: 110 },
      { field: "stock", headerName: "Stock", width: 100 },
      { field: "active", headerName: "Active", width: 100 },
      {
        field: "description",
        headerName: "Description",
        flex: 1,
        minWidth: 200,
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
        width: 110,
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
    [createdGetter, priceGetter, updatedGetter]
  );

  return (
    <Container sx={{ py: 3 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Typography variant="h5">Products</Typography>
        <Button
          startIcon={<AddIcon />}
          variant="contained"
          onClick={() => setOpenCreate(true)}
        >
          New Product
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

      {/* Create dialog */}
      <ProductFormDialog
        open={openCreate}
        onClose={() => setOpenCreate(false)}
        onSubmit={(form) => {
          createMut.mutate(form);
          setOpenCreate(false);
        }}
        title="New Product"
        submitLabel="Create"
      />

      {/* Edit dialog */}
      <ProductFormDialog
        open={!!editRow}
        onClose={() => setEditRow(null)}
        initial={
          editRow
            ? {
                name: editRow.name,
                sku: editRow.sku,
                price: Number(editRow.price),
                currency: editRow.currency,
                stock: Number(editRow.stock),
                description: editRow.description ?? "",
                active: !!editRow.active,
                images: [],
              }
            : undefined
        }
        title="Edit Product"
        submitLabel="Save"
        onSubmit={(form) => {
          if (!editRow) return;
          // Send only the fields you allow to change
          updateMut.mutate({
            id: editRow.id,
            patch: {
              name: form.name,
              sku: form.sku,
              price: form.price,
              currency: form.currency,
              stock: form.stock,
              description: form.description,
              active: form.active,
            },
          });
          setEditRow(null);
        }}
      />

      {/* Delete confirm */}
      <ConfirmDialog
        open={!!delId}
        title="Delete product?"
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
