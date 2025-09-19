import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { auth } from "../lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import type { ReactNode } from "react";
import LoadingOverlay from "./LoadingOverlay";

export default function RequireAuth({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [isAuthed, setIsAuthed] = useState<boolean>(!!auth.currentUser);
  const location = useLocation();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setIsAuthed(!!user);
      setReady(true);
    });
    return () => unsub();
  }, []);

  if (!ready) return <LoadingOverlay message="Checking session…" />;
  if (!isAuthed)
    return <Navigate to="/login" state={{ from: location }} replace />;

  return <>{children}</>;
}
