// src/pages/Home/index.tsx
import {
  Container,
  Box,
  Paper,
  Typography,
  Button,
  Stack,
  Divider,
  Link,
  Avatar,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../../lib/firebase";
import type { User } from "firebase/auth";

export default function Home({ user }: { user: User | null }) {
  const initials = (
    user?.displayName?.[0] ||
    user?.email?.[0] ||
    "U"
  ).toUpperCase();

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      {/* Center the card */}
      <Box
        sx={{
          minHeight: "60vh",
          display: "grid",
          placeItems: "center",
        }}
      >
        <Paper
          elevation={0}
          sx={{
            width: "100%",
            maxWidth: 560,
            p: { xs: 3, sm: 4 },
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 3,
            bgcolor: "background.paper",
            textAlign: "center",
          }}
        >
          <Stack spacing={2.5} alignItems="center">
            <Avatar
              sx={{
                width: 64,
                height: 64,
                bgcolor: "#000",
                color: "#fff",
                fontWeight: 800,
                fontSize: 24,
              }}
            >
              {initials}
            </Avatar>

            <Box>
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
                Welcome{user?.email ? "," : ""} {user?.email ?? "Guest"}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Manage products, customers, orders, and users — all in one
                place.
              </Typography>
            </Box>

            <Divider sx={{ width: "100%", my: 1 }} />

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1.5}
              sx={{ width: "100%", justifyContent: "center" }}
            >
              <Button
                component={RouterLink}
                to="/products"
                variant="contained"
                sx={{ minWidth: 160 }}
              >
                Go to Products
              </Button>

              <Button
                component={RouterLink}
                to="/orders"
                variant="outlined"
                sx={{ minWidth: 160 }}
              >
                View Orders
              </Button>
            </Stack>

            <Box>
              <Typography variant="body2" sx={{ mt: 1 }}>
                Or jump to{" "}
                <Link component={RouterLink} to="/customers" underline="hover">
                  Customers
                </Link>
                {user && (
                  <>
                    {" "}
                    or{" "}
                    <Link component={RouterLink} to="/users" underline="hover">
                      Users
                    </Link>
                  </>
                )}
                .
              </Typography>
            </Box>

            {user && (
              <>
                <Divider sx={{ width: "100%", my: 1 }} />
                <Button
                  variant="outlined"
                  onClick={() => signOut(auth)}
                  sx={{ alignSelf: "center" }}
                >
                  Sign out
                </Button>
              </>
            )}
          </Stack>
        </Paper>
      </Box>
    </Container>
  );
}
