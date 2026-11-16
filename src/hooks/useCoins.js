import { useEffect, useState } from "react";
import { getCoins } from "../services/coinGecko";

const useCoins = (limit) => {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadCoins = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await getCoins(limit, controller.signal);
        setCoins(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadCoins();
    return () => controller.abort();
  }, [limit]);

  return { coins, loading, error };
};

export default useCoins;
