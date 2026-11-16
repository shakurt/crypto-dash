import CoinCard from "../components/CoinCard";
import LimitSelector from "../components/LimitSelector";
import FilterInput from "../components/FilterInput";
import SortSelector from "../components/SortSelector";
import Spinner from "../components/Spinner";

const HomePage = ({
  coins,
  filter,
  setFilter,
  limit,
  setLimit,
  sortBy,
  setSortBy,
  loading,
  error,
}) => {
  const filterCoins = coins
    .filter((coin) => {
      return (
        coin.name.toLowerCase().includes(filter.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(filter.toLowerCase())
      );
    })
    .slice()
    .sort((a, b) => {
      switch (sortBy) {
        case "market_cap_desc":
          return b.market_cap - a.market_cap;
        case "market_cap_asc":
          return a.market_cap - b.market_cap;

        case "price_desc":
          return b.current_price - a.current_price;
        case "price_asc":
          return a.current_price - b.current_price;

        case "change_desc":
          return b.price_change_percentage_24h - a.price_change_percentage_24h;
        case "change_asc":
          return a.price_change_percentage_24h - b.price_change_percentage_24h;

        default:
          break;
      }
    });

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
          {!loading && !error && <span className="live-indicator"><i /> Live data</span>}
        </div>

        <div className="top-controls">
          <FilterInput filter={filter} onFilterChange={setFilter} />
          <LimitSelector limit={limit} onLimitChange={setLimit} />
          <SortSelector sortBy={sortBy} onSortChange={setSortBy} />
        </div>

        {loading && <Spinner />}
        {error && (
          <div className="status-card error" role="alert">
            <strong>Market data is unavailable</strong>
            <span>{error}. Please try again in a moment.</span>
          </div>
        )}

        {!loading && !error && (
          <div className="grid">
            {filterCoins.length > 0 ? (
              filterCoins.map((coin) => <CoinCard coin={coin} key={coin.id} />)
            ) : (
              <div className="status-card empty-state">
                <strong>No matching coins</strong>
                <span>Try a different name or symbol.</span>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};

export default HomePage;
