import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import { auth } from "./lib/firebase";
import {
  onAuthStateChanged,
} from "firebase/auth";
import type { User } from "firebase/auth";
import RequireAuth from "./components/RequireAuth";
import RequireRole from "./components/RequireRole";
import Products from "./pages/Products/index";
import Customers from "./pages/Customers";
import Orders from "./pages/Orders";
import Users from "./pages/Users";
import AppNav from "./components/AppNav";
import Home from "./pages/Home";
import Login from "./pages/Login";

export default function App() {
  const [user, setUser] = useState<User | null>(auth.currentUser);
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, setUser);
    return () => unsub();
  }, []);

  return (
    <BrowserRouter>
      <AppNav user={user} />

      <Routes>
        <Route path="/" element={<Home user={user} />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/products"
          element={
            <RequireAuth>
              <Products />
            </RequireAuth>
          }
        />
        <Route
          path="/customers"
          element={
            <RequireAuth>
              <Customers />
            </RequireAuth>
          }
        />
        <Route
          path="/orders"
          element={
            <RequireAuth>
              <Orders />
            </RequireAuth>
          }
        />
        <Route
          path="/users"
          element={
            <RequireRole roles={["admin"]}>
              <Users />
            </RequireRole>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
