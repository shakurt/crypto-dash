import { useMemo, useState } from "react";
import CoinCard from "../components/coins/CoinCard";
import MarketControls from "../components/coins/MarketControls";
import LoadingIndicator from "../components/ui/LoadingIndicator";
import useCoins from "../hooks/useCoins";
import { filterAndSortCoins } from "../utils/coins";

const HomePage = () => {
  const [limit, setLimit] = useState(10);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("market_cap_desc");
  const { coins, loading, error } = useCoins(limit);

  const visibleCoins = useMemo(
    () => filterAndSortCoins(coins, query, sortBy),
    [coins, query, sortBy]
  );

  return (
    <div className="page-shell">
      <section className="hero">
        <div>
          <span className="eyebrow">Live cryptocurrency market</span>
          <h1>Track the market.<br />Spot the movement.</h1>
          <p>
            Explore real-time prices, market caps, and 24-hour performance for
            the world&apos;s leading cryptocurrencies.
          </p>
        </div>
        <div className="hero-orbit" aria-hidden="true">
          <span className="orbit-ring" />
          <span className="orbit-core">₿</span>
        </div>
      </section>

      <section className="market-section" aria-labelledby="market-title">
        <div className="section-heading">
          <div>
            <span className="section-kicker">Market overview</span>
            <h2 id="market-title">Top cryptocurrencies</h2>
          </div>
          {!loading && !error ? (
            <span className="live-indicator"><i /> Live data</span>
          ) : null}
        </div>

        <MarketControls
          query={query}
          limit={limit}
          sortBy={sortBy}
          onQueryChange={setQuery}
          onLimitChange={setLimit}
          onSortChange={setSortBy}
        />

        {loading ? <LoadingIndicator /> : null}
        {error ? (
          <div className="status-card error" role="alert">
            <strong>Market data is unavailable</strong>
            <span>{error}. Please try again in a moment.</span>
          </div>
        ) : null}

        {!loading && !error ? (
          <div className="grid">
            {visibleCoins.length > 0 ? (
              visibleCoins.map((coin) => <CoinCard coin={coin} key={coin.id} />)
            ) : (
              <div className="status-card empty-state">
                <strong>No matching coins</strong>
                <span>Try a different name or symbol.</span>
              </div>
            )}
          </div>
        ) : null}
      </section>
    </div>
  );
};

export default HomePage;
