import { Link } from "react-router";

const CoinCard = ({ coin }) => {
  const change = coin.price_change_percentage_24h ?? 0;

  return (
    <Link to={`/coin/${coin.id}`} className="coin-card-link" aria-label={`View ${coin.name} details`}>
      <article className="coin-card">
        <div className="coin-header">
          <img src={coin.image} alt={coin.name} className="coin-image" />
          <div className="coin-name">
            <h2>{coin.name}</h2>
            <p className="symbol">{coin.symbol.toUpperCase()}</p>
          </div>
          <span className={`change-badge ${change >= 0 ? "positive" : "negative"}`}>
            {change >= 0 ? "+" : ""}{change.toFixed(2)}%
          </span>
        </div>
        <div className="coin-price"><span>Current price</span><strong>${coin.current_price.toLocaleString()}</strong></div>
        <div className="market-cap"><span>Market cap</span><span>${coin.market_cap.toLocaleString()}</span></div>
        <span className="view-details">View details <span aria-hidden="true">→</span></span>
      </article>
    </Link>
  );
};

export default CoinCard;
