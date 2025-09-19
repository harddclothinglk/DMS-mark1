import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { auth } from "../lib/firebase";
import { getIdTokenResult, onAuthStateChanged } from "firebase/auth";
import type { ReactNode } from "react";
import LoadingOverlay from "./LoadingOverlay";

export default function RequireRole({
  children,
  roles,
}: {
  children: ReactNode;
  roles: string[];
}) {
  const location = useLocation();
  const [ready, setReady] = useState(false);
  const [ok, setOk] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setReady(true);
        setOk(false);
        return;
      }
      const t = await getIdTokenResult(user, true);
      const claimRole = (t.claims as any).role;
      setOk(!!claimRole && roles.includes(claimRole as string));
      setReady(true);
    });
    return () => unsub();
  }, [roles]);

  if (!ready) return <LoadingOverlay message="Checking permissions…" />;
  if (!ok) return <Navigate to="/login" state={{ from: location }} replace />;

  return <>{children}</>;
}
