import { useMemo } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  TimeScale,
  Tooltip,
} from "chart.js";
import "chartjs-adapter-date-fns";
import useCoinChart from "../../hooks/useCoinChart";
import LoadingIndicator from "../ui/LoadingIndicator";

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

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: { mode: "index", intersect: false },
  plugins: {
    legend: { display: false },
    tooltip: { mode: "index", intersect: false },
  },
  scales: {
    x: {
      type: "time",
      time: { unit: "day" },
      ticks: { autoSkip: true, maxTicksLimit: 7, color: "#78839a" },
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
};

const CoinChart = ({ coinId }) => {
  const { prices, loading, error } = useCoinChart(coinId);

  const chartData = useMemo(
    () => ({
      datasets: [{
        label: "Price (USD)",
        data: prices.map(([timestamp, price]) => ({ x: timestamp, y: price })),
        fill: true,
        borderColor: "#8b9cff",
        backgroundColor: "rgba(124, 140, 255, 0.10)",
        pointRadius: 0,
        borderWidth: 2,
        tension: 0.35,
      }],
    }),
    [prices]
  );

  if (loading) return <LoadingIndicator label="Loading price history..." />;
  if (error) return <div className="chart-error">{error}</div>;

  return (
    <div className="chart-wrap">
      <Line data={chartData} options={chartOptions} />
    </div>
  );
};

export default CoinChart;
