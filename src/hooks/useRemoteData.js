import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchData } from '../services/helper/helper';

// Loads one endpoint and exposes { data, loading, error, reload }.
export const useRemoteData = (url, { customerApi = false, initial = [] } = {}) => {
  const [data, setData] = useState(initial);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const mounted = useRef(true);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchData(url, customerApi);
      if (mounted.current) setData(result ?? initial);
    } catch (e) {
      console.log(`Request failed: ${url}`, e?.message);
      if (mounted.current) setError(e);
    } finally {
      if (mounted.current) setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url, customerApi]);

  useEffect(() => {
    mounted.current = true;
    load();
    return () => {
      mounted.current = false;
    };
  }, [load]);

  return { data, loading, error, reload: load };
};
