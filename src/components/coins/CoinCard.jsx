import { Link } from "react-router";
import { formatCurrency, formatNumber } from "../../utils/coins";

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
        <div className="coin-price"><span>Current price</span><strong>{formatCurrency(coin.current_price)}</strong></div>
        <div className="market-cap"><span>Market cap</span><span>${formatNumber(coin.market_cap)}</span></div>
        <span className="view-details">View details <span aria-hidden="true">→</span></span>
      </article>
    </Link>
  );
};

export default CoinCard;
