import { Link, useParams } from "react-router";
import CoinChart from "../components/coins/CoinChart";
import LoadingIndicator from "../components/ui/LoadingIndicator";
import useCoinDetails from "../hooks/useCoinDetails";
import {
  formatCurrency,
  formatNumber,
  getDescriptionSummary,
} from "../utils/coins";

const DetailStat = ({ label, value, caption }) => (
  <div>
    <span>{label}</span>
    <strong>{value}</strong>
    {caption ? <small>{caption}</small> : null}
  </div>
);

const ExternalLink = ({ href, children }) => {
  if (!href) return null;

  return (
    <p>
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children} <span aria-hidden="true">↗</span>
      </a>
    </p>
  );
};

const CoinDetailsPage = () => {
  const { id } = useParams();
  const { coin, loading, error } = useCoinDetails(id);

  if (loading) {
    return (
      <main className="coin-details-container">
        <Link to="/" className="back-link"><span aria-hidden="true">←</span> Back to dashboard</Link>
        <LoadingIndicator label="Loading coin details..." />
      </main>
    );
  }

  if (error || !coin) {
    return (
      <main className="coin-details-container">
        <Link to="/" className="back-link"><span aria-hidden="true">←</span> Back to dashboard</Link>
        <div className="status-card error" role="alert">
          <strong>Could not load this coin</strong>
          <span>{error ?? "No data was returned."}</span>
        </div>
      </main>
    );
  }

  const { market_data: marketData } = coin;
  const priceChange = marketData.price_change_percentage_24h ?? 0;
  const description = getDescriptionSummary(coin.description?.en);
  const homepage = coin.links?.homepage?.find(Boolean);
  const explorer = coin.links?.blockchain_site?.find(Boolean);
  const categories = coin.categories?.slice(0, 4) ?? [];

  return (
    <main className="coin-details-container">
      <Link to="/" className="back-link"><span aria-hidden="true">←</span> Back to dashboard</Link>

      <section className="coin-detail-hero">
        <div className="detail-identity">
          <img src={coin.image.large} alt="" className="coin-details-image" />
          <div>
            <span className="detail-rank">Market rank #{coin.market_cap_rank}</span>
            <h1 className="coin-details-title">{coin.name}</h1>
            <span className="detail-symbol">{coin.symbol.toUpperCase()}</span>
          </div>
        </div>
        <div className="detail-price">
          <span>Current price</span>
          <strong>{formatCurrency(marketData.current_price.usd)}</strong>
          <span className={priceChange >= 0 ? "positive" : "negative"}>
            {priceChange >= 0 ? "+" : ""}{priceChange.toFixed(2)}% today
          </span>
        </div>
      </section>

      {description ? <p className="coin-details-description">{description}</p> : null}

      <div className="coin-details-info">
        <DetailStat label="Market cap" value={formatCurrency(marketData.market_cap.usd)} />
        <DetailStat label="24h high" value={formatCurrency(marketData.high_24h.usd)} />
        <DetailStat label="24h low" value={formatCurrency(marketData.low_24h.usd)} />
        <DetailStat label="Circulating supply" value={formatNumber(marketData.circulating_supply)} />
        <DetailStat label="Total supply" value={formatNumber(marketData.total_supply)} />
        <DetailStat
          label="All-time high"
          value={formatCurrency(marketData.ath.usd)}
          caption={new Date(marketData.ath_date.usd).toLocaleDateString()}
        />
      </div>

      <section className="chart-card">
        <div className="chart-heading">
          <div>
            <span className="section-kicker">7-day performance</span>
            <h2>Price history</h2>
          </div>
          <span>USD</span>
        </div>
        <CoinChart coinId={coin.id} />
      </section>

      <div className="coin-details-links">
        <ExternalLink href={homepage}>Official website</ExternalLink>
        <ExternalLink href={explorer}>Blockchain explorer</ExternalLink>
        {categories.length > 0 ? (
          <p className="categories">
            {categories.map((category) => <span key={category}>{category}</span>)}
          </p>
        ) : null}
      </div>
    </main>
  );
};

export default CoinDetailsPage;
