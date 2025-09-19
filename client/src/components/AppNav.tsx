import {
  AppBar,
  Toolbar,
  Typography,
  Link,
  Box,
  IconButton,
  Container,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Avatar,
  Menu,
  MenuItem,
  Divider,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import MenuIcon from "@mui/icons-material/Menu";
import LogoutIcon from "@mui/icons-material/Logout";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { useMemo, useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../lib/firebase";
import type { User } from "firebase/auth";

type Item = { to: string; label: string };

const NAV_ITEMS: Item[] = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/customers", label: "Customers" },
  { to: "/orders", label: "Orders" },
  { to: "/users", label: "Users" },
];

function NavItem({ to, label }: Item) {
  const { pathname } = useLocation();
  const active = pathname === to || pathname.startsWith(to + "/");

  return (
    <Link
      component={RouterLink}
      to={to}
      color="inherit"
      underline="none"
      sx={(theme) => ({
        px: 1.25,
        py: 0.5,
        borderRadius: 1,
        letterSpacing: 0.3,
        transition: "all .15s ease",
        ...(active
          ? {
              bgcolor: theme.palette.common.white,
              color: theme.palette.common.black,
              fontWeight: 700,
            }
          : {
              fontWeight: 500,
              "&:hover": {
                bgcolor: alpha(theme.palette.common.white, 0.15),
              },
            }),
      })}
      aria-current={active ? "page" : undefined}
    >
      {label}
    </Link>
  );
}

export default function AppNav({ user }: { user: User | null }) {
  const { pathname } = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [acctEl, setAcctEl] = useState<null | HTMLElement>(null);

  // hide "Users" link for non-admins (optional)
  const items = useMemo(() => {
    if (!user)
      return [
        ...NAV_ITEMS.filter((i) => i.to !== "/users"),
        { to: "/login", label: "Login" },
      ];
    return NAV_ITEMS;
  }, [user]);

  const initials = (
    user?.displayName?.[0] ||
    user?.email?.[0] ||
    "U"
  ).toUpperCase();

  return (
    <AppBar
      position="sticky"
      color="primary"
      enableColorOnDark
      sx={{ borderBottom: "1px solid #000" }}
    >
      <Container maxWidth="lg" disableGutters>
        <Toolbar sx={{ gap: 2, minHeight: 64, px: { xs: 1.5, sm: 2 } }}>
          {/* Left: brand + mobile menu */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <IconButton
              edge="start"
              color="inherit"
              aria-label="menu"
              onClick={() => setDrawerOpen(true)}
              sx={{ display: { xs: "inline-flex", md: "none" } }}
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: 1 }}>
              HARDD&nbsp;DMS
            </Typography>
          </Box>

          {/* Center / Right: desktop nav */}
          <Box
            sx={{
              flexGrow: 1,
              display: { xs: "none", md: "flex" },
              gap: 1.25,
              alignItems: "center",
              justifyContent: "flex-end",
            }}
          >
            {items.map((it) => (
              <NavItem key={it.to} {...it} />
            ))}

            {/* Account menu */}
            {user && (
              <>
                <Divider
                  orientation="vertical"
                  flexItem
                  sx={{ mx: 1, borderColor: alpha("#fff", 0.25) }}
                />
                <IconButton
                  size="small"
                  color="inherit"
                  onClick={(e) => setAcctEl(e.currentTarget)}
                  aria-label="Account menu"
                  sx={{
                    border: "1px solid",
                    borderColor: alpha("#fff", 0.35),
                  }}
                >
                  <Avatar
                    sx={{
                      width: 28,
                      height: 28,
                      bgcolor: "#fff",
                      color: "#000",
                      fontSize: 14,
                      fontWeight: 700,
                    }}
                  >
                    {initials}
                  </Avatar>
                </IconButton>
                <Menu
                  open={Boolean(acctEl)}
                  anchorEl={acctEl}
                  onClose={() => setAcctEl(null)}
                  anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                  transformOrigin={{ vertical: "top", horizontal: "right" }}
                >
                  <MenuItem disabled>{user.email || "Signed in"}</MenuItem>
                  <Divider />
                  <MenuItem
                    onClick={() => {
                      setAcctEl(null);
                      signOut(auth);
                    }}
                  >
                    <LogoutIcon fontSize="small" style={{ marginRight: 8 }} />
                    Sign out
                  </MenuItem>
                </Menu>
              </>
            )}
          </Box>
        </Toolbar>
      </Container>

      {/* Mobile drawer */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: (theme) => ({
            width: 260,
            bgcolor: theme.palette.common.black,
            color: theme.palette.common.white,
          }),
        }}
      >
        <Box sx={{ px: 2, py: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
            HARDD DMS
          </Typography>
        </Box>
        <List sx={{ px: 1 }}>
          {items.map((it) => {
            const active =
              pathname === it.to || pathname.startsWith(it.to + "/");
            return (
              <ListItemButton
                key={it.to}
                component={RouterLink}
                to={it.to}
                onClick={() => setDrawerOpen(false)}
                sx={(theme) => ({
                  borderRadius: 1,
                  mb: 0.5,
                  ...(active
                    ? {
                        bgcolor: theme.palette.common.white,
                        color: theme.palette.common.black,
                        "&:hover": { bgcolor: theme.palette.common.white },
                      }
                    : {
                        "&:hover": {
                          bgcolor: alpha(theme.palette.common.white, 0.12),
                        },
                      }),
                })}
              >
                <ListItemText primary={it.label} />
              </ListItemButton>
            );
          })}
        </List>

        {user && (
          <>
            <Divider sx={{ my: 1, borderColor: alpha("#fff", 0.25) }} />
            <Box sx={{ px: 2, pb: 2, display: "grid", gap: 1 }}>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                {user.email}
              </Typography>
              <ListItemButton
                onClick={() => {
                  setDrawerOpen(false);
                  signOut(auth);
                }}
                sx={(theme) => ({
                  borderRadius: 1,
                  color: theme.palette.common.white,
                  border: "1px solid",
                  borderColor: alpha("#fff", 0.3),
                  "&:hover": { bgcolor: alpha("#fff", 0.12) },
                })}
              >
                <LogoutIcon fontSize="small" style={{ marginRight: 8 }} />
                <ListItemText primary="Sign out" />
              </ListItemButton>
            </Box>
          </>
        )}
      </Drawer>
    </AppBar>
  );
}
