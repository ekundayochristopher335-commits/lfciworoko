import { createContext, useContext, useEffect, useState } from "react";
import { getSession, onAuthChange, signOut as doSignOut, getCurrentRole } from "../lib/cms";

const AuthCtx = createContext(null);

export function AdminAuthProvider({ children }) {
  const [user, setUser] = useState(undefined); // undefined = loading
  const [role, setRole] = useState(null);

  useEffect(() => {
    let active = true;
    (async () => {
      const session = await getSession();
      if (!active) return;
      setUser(session?.user || null);
      setRole(await getCurrentRole());
    })();
    const unsub = onAuthChange(async (session) => {
      setUser(session?.user || null);
      setRole(await getCurrentRole());
    });
    return () => { active = false; unsub(); };
  }, []);

  const logout = async () => { await doSignOut(); setUser(null); setRole(null); };

  return (
    <AuthCtx.Provider value={{ user, role, loading: user === undefined, logout }}>
      {children}
    </AuthCtx.Provider>
  );
}

export function useAdminAuth() {
  return useContext(AuthCtx);
}