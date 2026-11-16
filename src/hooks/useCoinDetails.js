import { useEffect, useState } from "react";
import { getCoinDetails } from "../services/coinGecko";

const useCoinDetails = (coinId) => {
  const [coin, setCoin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadCoin = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await getCoinDetails(coinId, controller.signal);
        setCoin(data);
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

    loadCoin();
    return () => controller.abort();
  }, [coinId]);

  return { coin, loading, error };
};

export default useCoinDetails;
