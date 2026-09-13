import { createContext, useContext, useEffect, useState } from "react";
import { getPublicData } from "./cms";

const CmsContext = createContext({ data: null, loading: true, refresh: async () => {} });

export function CmsProvider({ children }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try { setData(await getPublicData()); }
    catch { setData(null); }
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  return (
    <CmsContext.Provider value={{ data, loading, refresh: load }}>
      {children}
    </CmsContext.Provider>
  );
}

export function useCms() {
  return useContext(CmsContext);
}