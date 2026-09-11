import { useEffect } from "react";

export default function usePageTitle(title) {
  useEffect(() => {
    const base = "Living Faith Church Iworoko";
    document.title = title ? `${title} — ${base}` : `${base} — Winners Chapel`;
  }, [title]);
}
