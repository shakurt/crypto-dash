import { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  TimeScale,
  Filler,
} from "chart.js";
import "chartjs-adapter-date-fns";
import Spinner from "./Spinner";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  TimeScale,
  Filler
);

const API_URL = import.meta.env.VITE_COIN_API_URL;

const CoinChart = ({ coinId }) => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const res = await fetch(
          `${API_URL}/${coinId}/market_chart?vs_currency=usd&days=7`
        );
        if (!res.ok) throw new Error("Chart data is unavailable");

        const data = await res.json();
        const prices = data.prices.map((price) => ({ x: price[0], y: price[1] }));

        setChartData({
          datasets: [{
            label: "Price (USD)",
            data: prices,
            fill: true,
            borderColor: "#8b9cff",
            backgroundColor: "rgba(124, 140, 255, 0.10)",
            pointRadius: 0,
            borderWidth: 2,
            tension: 0.35,
          }],
        });
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPrices();
  }, [coinId]);

  if (loading) return <Spinner />;
  if (error) return <div className="chart-error">{error}</div>;

  return (
    <div className="chart-wrap">
      <Line
        data={chartData}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: { mode: "index", intersect: false },
          },
          scales: {
            x: {
              type: "time",
              time: {
                unit: "day",
              },
              ticks: {
                autoSkip: true,
                maxTicksLimit: 7,
                color: "#78839a",
              },
              grid: { display: false },
            },
            y: {
              ticks: {
                callback: (value) => `$${value.toLocaleString()}`,
                color: "#78839a",
              },
              grid: { color: "rgba(255, 255, 255, 0.06)" },
            },
          },
        }}
      />
    </div>
  );
};

export default CoinChart;
