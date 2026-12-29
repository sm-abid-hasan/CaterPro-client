"use client";
import { useCallback, useEffect, useState } from "react";
import { api } from "./api";

// Loads data from the API.  const { data, loading, error, reload } = useApi("/packages");
// Pass null as the path to skip loading.
export function useApi(path) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(path));
  const [error, setError] = useState("");

  const load = useCallback(
    async (silent = false) => {
      if (!path) return;
      if (!silent) setLoading(true);
      setError("");
      try {
        setData(await api.get(path));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    },
    [path]
  );

  useEffect(() => {
    load();
  }, [load]);

  return { data, loading, error, reload: () => load(true) };
}
