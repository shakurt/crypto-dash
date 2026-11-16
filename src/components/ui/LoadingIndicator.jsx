import { BarLoader } from "react-spinners";

const LoadingIndicator = ({ label = "Loading market data..." }) => {
  return (
    <div className="spinner-wrap" role="status" aria-live="polite">
      <BarLoader
        color="#7c8cff"
        width={180}
        cssOverride={{ borderRadius: "999px" }}
        aria-label="Loading..."
      />
      <span>{label}</span>
    </div>
  );
};

export default LoadingIndicator;
