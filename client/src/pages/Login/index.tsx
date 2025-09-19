import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
} from "firebase/auth";
import { auth } from "../../lib/firebase";

import {
  Backdrop,
  Box,
  Stack,
  Typography,
  TextField,
  InputAdornment,
  IconButton,
  Button,
  Divider,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

export default function Login() {
  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("password");
  const [showPw, setShowPw] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const nav = useNavigate();
  const location = useLocation() as any;
  const from = location.state?.from?.pathname || "/";

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      if (u) nav(from, { replace: true });
    });
    return () => unsub();
  }, []);

  async function handleLogin() {
    setSubmitting(true);
    setErr(null);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      nav(from, { replace: true });
    } catch (e: any) {
      setErr(e?.message ?? "Failed to sign in");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSignup() {
    setSubmitting(true);
    setErr(null);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      nav(from, { replace: true });
    } catch (e: any) {
      setErr(e?.message ?? "Failed to sign up");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Backdrop
      open
      sx={{
        zIndex: (t) => t.zIndex.modal + 1,
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: 420,
          px: 3,
          py: 4,
          bgcolor: "#000",
          color: "#fff",
          borderRadius: 3,
          border: "1px solid rgba(255,255,255,0.18)",
          boxShadow: "0 8px 40px rgba(0,0,0,.6)",
        }}
      >
        <Stack spacing={2.5}>
          <Box>
            <Typography
              variant="h5"
              sx={{ fontWeight: 800, letterSpacing: 0.5 }}
            >
              Welcome back
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8 }}>
              Sign in to manage products, customers, and orders.
            </Typography>
          </Box>

          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            size="small"
            fullWidth
            sx={{
              "& .MuiInputBase-input": { color: "#fff" },
              "& .MuiInputLabel-root": { color: "rgba(255,255,255,0.8)" },
              "& .MuiOutlinedInput-root fieldset": {
                borderColor: "rgba(255,255,255,0.35)",
              },
              "& .MuiOutlinedInput-root:hover fieldset": {
                borderColor: "#fff",
              },
              "& .MuiOutlinedInput-root.Mui-focused fieldset": {
                borderColor: "#fff",
              },
            }}
          />

          <TextField
            label="Password"
            type={showPw ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            size="small"
            fullWidth
            sx={{
              "& .MuiInputBase-input": { color: "#fff" },
              "& .MuiInputLabel-root": { color: "rgba(255,255,255,0.8)" },
              "& .MuiOutlinedInput-root fieldset": {
                borderColor: "rgba(255,255,255,0.35)",
              },
              "& .MuiOutlinedInput-root:hover fieldset": {
                borderColor: "#fff",
              },
              "& .MuiOutlinedInput-root.Mui-focused fieldset": {
                borderColor: "#fff",
              },
            }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label={showPw ? "Hide password" : "Show password"}
                    onClick={() => setShowPw((v) => !v)}
                    edge="end"
                    sx={{ color: "#fff" }}
                  >
                    {showPw ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleLogin();
            }}
          />

          {err && (
            <Typography variant="body2" sx={{ color: "#ffb3b3" }}>
              {err}
            </Typography>
          )}

          <Stack direction="row" spacing={1}>
            <Button
              variant="contained"
              onClick={handleLogin}
              disabled={submitting}
              fullWidth
              sx={{
                bgcolor: "#fff",
                color: "#000",
                "&:hover": { bgcolor: "#eaeaea" },
              }}
            >
              Sign in
            </Button>
            <Button
              variant="outlined"
              onClick={handleSignup}
              disabled={submitting}
              fullWidth
              sx={{ borderColor: "#fff", color: "#fff" }}
            >
              Sign up
            </Button>
          </Stack>

          <Divider sx={{ borderColor: "rgba(255,255,255,0.2)" }} />

          <Typography
            variant="caption"
            sx={{ opacity: 0.7, textAlign: "center" }}
          >
            Tip: use your admin account to access Users.
          </Typography>
        </Stack>
      </Box>
    </Backdrop>
  );
}
