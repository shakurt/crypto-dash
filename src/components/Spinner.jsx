import { BarLoader } from "react-spinners";

const Spinner = ({ color = "#7c8cff" }) => {
  return (
    <div className="spinner-wrap" role="status" aria-live="polite">
      <BarLoader
        color={color}
        width={180}
        cssOverride={{ borderRadius: "999px" }}
        aria-label="Loading..."
      />
      <span>Loading market data...</span>
    </div>
  );
};

export default Spinner;
