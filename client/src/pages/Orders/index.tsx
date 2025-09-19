import { useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { listOrders, updateOrderStatus } from "../../api/orders";
import type { Order } from "../../types/models";
import { Container, Typography, MenuItem, Select, Box } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef, GridValueGetter } from "@mui/x-data-grid";

export default function Orders() {
  const qc = useQueryClient();
  const { data = [], isLoading } = useQuery({
    queryKey: ["orders"],
    queryFn: listOrders,
  });

  const upd = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      updateOrderStatus(id, status),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["orders"] }),
  });

  const totalGetter: GridValueGetter<Order, string> = (_value, row) =>
    `${(Number(row.total ?? 0) / 100).toFixed(2)} ${row.currency}`;

  const createdGetter: GridValueGetter<Order, string> = (_value, row) =>
    new Date(Number(row.createdAt)).toLocaleString();

  const cols: GridColDef<Order>[] = useMemo(
    () => [
      { field: "id", headerName: "ID", width: 220 },
      { field: "customerId", headerName: "Customer", width: 220 },
      {
        field: "totalDisplay",
        headerName: "Total",
        width: 140,
        valueGetter: totalGetter,
      },
      { field: "status", headerName: "Status", width: 120 },
      {
        field: "createdAtDisplay",
        headerName: "Created",
        width: 180,
        valueGetter: createdGetter,
      },
      {
        field: "statusAction",
        headerName: "Change Status",
        width: 180,
        sortable: false,
        filterable: false,
        renderCell: (params) => {
          const row = params.row as Order;
          return (
            <Select
              size="small"
              value={row.status}
              onChange={(e) =>
                upd.mutate({
                  id: String(row.id),
                  status: e.target.value as Order["status"],
                })
              }
            >
              {["pending", "paid", "shipped", "delivered", "cancelled"].map(
                (s) => (
                  <MenuItem key={s} value={s}>
                    {s}
                  </MenuItem>
                )
              )}
            </Select>
          );
        },
      },
    ],
    [createdGetter, totalGetter, upd]
  );

  return (
    <Container sx={{ py: 3 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
        <Typography variant="h5">Orders</Typography>
      </Box>
      <div style={{ height: 520, width: "100%" }}>
        <DataGrid
          rows={data}
          columns={cols}
          getRowId={(r) => r.id}
          loading={isLoading}
          disableRowSelectionOnClick
        />
      </div>
    </Container>
  );
}
