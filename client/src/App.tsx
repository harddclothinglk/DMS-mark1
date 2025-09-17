import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { auth } from "./lib/firebase";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut
} from "firebase/auth";
import type { User } from "firebase/auth";
import RequireAuth from "./components/RequireAuth";
import Products from "./pages/Products";

function Login() {
  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("password");
  const nav = useNavigate();
  const location = useLocation() as any;
  const from = location.state?.from?.pathname || "/";

  async function handleLogin() {
    await signInWithEmailAndPassword(auth, email, password);
    nav(from, { replace: true });
  }
  async function handleSignup() {
    await createUserWithEmailAndPassword(auth, email, password);
    nav(from, { replace: true });
  }

  return (
    <div style={{ padding: 16 }}>
      <h2>Login</h2>
      <input
        placeholder="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={handleLogin}>Sign in</button>
        <button onClick={handleSignup}>Sign up</button>
      </div>
    </div>
  );
}

function Home({ user }: { user: User | null }) {
  return (
    <div style={{ padding: 16 }}>
      <h2>Home</h2>
      <div>Logged in as: {user?.email ?? "guest"}</div>
      <p>
        <Link to="/products">Go to Products (protected)</Link>
      </p>
      {user && <button onClick={() => signOut(auth)}>Sign out</button>}
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState<User | null>(auth.currentUser);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, setUser);
    return () => unsub();
  }, []);

  return (
    <BrowserRouter>
      <nav style={{ display: "flex", gap: 12, padding: 12 }}>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        {!user && <Link to="/login">Login</Link>}
      </nav>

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
      </Routes>
    </BrowserRouter>
  );
}
