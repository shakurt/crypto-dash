import { useEffect, useState } from "react";
import { getCoinMarketChart } from "../services/coinGecko";

const useCoinChart = (coinId) => {
  const [prices, setPrices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadChart = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await getCoinMarketChart(coinId, controller.signal);
        setPrices(data.prices ?? []);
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

    loadChart();
    return () => controller.abort();
  }, [coinId]);

  return { prices, loading, error };
};

export default useCoinChart;
