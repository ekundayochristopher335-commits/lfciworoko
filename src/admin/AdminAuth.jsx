import { createContext, useContext, useEffect, useState } from "react";
import { getSession, onAuthChange, signOut as doSignOut, getCurrentRole } from "../lib/cms";

const AuthCtx = createContext(null);

export function AdminAuthProvider({ children }) {
  const [user, setUser] = useState(undefined); // undefined = loading
  const [role, setRole] = useState(null);

  useEffect(() => {
    let active = true;
    let request = 0;
    const update = async (session) => {
      const current = ++request;
      const nextRole = session?.user ? await getCurrentRole() : null;
      if (!active || current !== request) return;
      setRole(nextRole);
      setUser(session?.user || null);
    };
    (async () => {
      const session = await getSession();
      if (active) await update(session);
    })();
    const unsub = onAuthChange((session) => {
      setTimeout(() => { if (active) update(session); }, 0);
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
