import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { listUsers, createUser } from "../../api/users";
import {
  Container,
  Typography,
  Box,
  Button,
  Stack,
  TextField,
} from "@mui/material";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import { useMemo, useState } from "react";
import AddIcon from "@mui/icons-material/Add";

type Row = {
  uid: string;
  email: string | null;
  displayName: string | null;
  disabled: boolean;
  role: string | null;
};

export default function Users() {
  const qc = useQueryClient();
  const { data = [], isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: listUsers,
  });

  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [role, setRole] = useState("staff");

  const createMut = useMutation({
    mutationFn: () => createUser({ email, password, displayName, role }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["users"] });
      setOpen(false);
      setEmail("");
      setPassword("");
      setDisplayName("");
    },
  });

  const cols: GridColDef<Row>[] = useMemo(
    () => [
      { field: "email", headerName: "Email", flex: 1, minWidth: 220 },
      { field: "displayName", headerName: "Name", width: 180 },
      { field: "role", headerName: "Role", width: 120 },
      { field: "disabled", headerName: "Disabled", width: 120 },
    ],
    []
  );

  return (
    <Container sx={{ py: 3 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
        <Typography variant="h5">Users (Admin)</Typography>
        <Button
          startIcon={<AddIcon />}
          variant="contained"
          onClick={() => setOpen(true)}
        >
          New User
        </Button>
      </Box>

      <div style={{ height: 520, width: "100%" }}>
        <DataGrid
          rows={data}
          columns={cols}
          getRowId={(r) => r.uid}
          loading={isLoading}
          disableRowSelectionOnClick
        />
      </div>

      {open && (
        <Box sx={{ mt: 2, maxWidth: 420 }}>
          <Stack spacing={2}>
            <TextField
              label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <TextField
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <TextField
              label="Display name"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
            />
            <TextField
              label="Role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="admin or staff"
            />
            <Box sx={{ display: "flex", gap: 1 }}>
              <Button variant="outlined" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button variant="contained" onClick={() => createMut.mutate()}>
                Create
              </Button>
            </Box>
          </Stack>
        </Box>
      )}
    </Container>
  );
}
