import { Link, useParams } from "react-router";
import { useState, useEffect } from "react";
import Spinner from "../components/Spinner";
import CoinChart from "../components/CoinChart";

const API_URL = import.meta.env.VITE_COIN_API_URL;

const CoinDetailsPage = () => {
  const { id } = useParams();
  const [coin, setCoin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCoin = async () => {
      try {
        const res = await fetch(`${API_URL}/${id}`);
        if (!res.ok) throw new Error("Failed to fetch the data");
        const data = await res.json();
        setCoin(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCoin();
  }, [id]);

  return (
    <main className="coin-details-container">
      <Link to="/" className="back-link"><span aria-hidden="true">←</span> Back to dashboard</Link>

      {loading && <Spinner />}
      {error && <div className="status-card error" role="alert"><strong>Could not load this coin</strong><span>{error}</span></div>}

      {!loading && !error && coin && (
        <>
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
              <strong>${coin.market_data.current_price.usd.toLocaleString()}</strong>
              <span className={coin.market_data.price_change_percentage_24h >= 0 ? "positive" : "negative"}>
                {coin.market_data.price_change_percentage_24h >= 0 ? "+" : ""}{coin.market_data.price_change_percentage_24h.toFixed(2)}% today
              </span>
            </div>
          </section>

          {coin.description.en && <p className="coin-details-description">{coin.description.en.split(". ")[0] + "."}</p>}

          <div className="coin-details-info">
            <div><span>Market cap</span><strong>${coin.market_data.market_cap.usd.toLocaleString()}</strong></div>
            <div><span>24h high</span><strong>${coin.market_data.high_24h.usd.toLocaleString()}</strong></div>
            <div><span>24h low</span><strong>${coin.market_data.low_24h.usd.toLocaleString()}</strong></div>
            <div><span>Circulating supply</span><strong>{coin.market_data.circulating_supply.toLocaleString()}</strong></div>
            <div><span>Total supply</span><strong>{coin.market_data.total_supply?.toLocaleString() || "N/A"}</strong></div>
            <div><span>All-time high</span><strong>${coin.market_data.ath.usd.toLocaleString()}</strong><small>{new Date(coin.market_data.ath_date.usd).toLocaleDateString()}</small></div>
          </div>

          <section className="chart-card">
            <div className="chart-heading"><div><span className="section-kicker">7-day performance</span><h2>Price history</h2></div><span>USD</span></div>
            <CoinChart coinId={coin.id} />
          </section>

          <div className="coin-details-links">
            {coin.links.homepage[0] && (
              <p>
                <a
                  href={coin.links.homepage[0]}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Official website <span aria-hidden="true">↗</span>
                </a>
              </p>
            )}

            {coin.links.blockchain_site[0] && (
              <p>
                <a
                  href={coin.links.blockchain_site[0]}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Blockchain explorer <span aria-hidden="true">↗</span>
                </a>
              </p>
            )}

            {coin.categories.length > 0 && <p className="categories">{coin.categories.slice(0, 4).map((category) => <span key={category}>{category}</span>)}</p>}
          </div>
        </>
      )}

      {!loading && !error && !coin && <div className="status-card">No data found.</div>}
    </main>
  );
};

export default CoinDetailsPage;
