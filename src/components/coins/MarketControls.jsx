const limitOptions = [5, 10, 20, 50, 100];

const sortOptions = [
  ["market_cap_desc", "Market Cap (High to Low)"],
  ["market_cap_asc", "Market Cap (Low to High)"],
  ["price_desc", "Price (High to Low)"],
  ["price_asc", "Price (Low to High)"],
  ["change_desc", "24h Change (High to Low)"],
  ["change_asc", "24h Change (Low to High)"],
];

const MarketControls = ({ query, limit, sortBy, onQueryChange, onLimitChange, onSortChange }) => (
  <div className="top-controls">
    <div className="filter">
      <input
        id="coin-filter"
        type="search"
        value={query}
        placeholder="Search by name or symbol..."
        aria-label="Search coins by name or symbol"
        onChange={(event) => onQueryChange(event.target.value)}
      />
    </div>

    <div className="controls">
      <label htmlFor="limit">Show</label>
      <select
        value={limit}
        name="limit"
        id="limit"
        onChange={(event) => onLimitChange(Number(event.target.value))}
      >
        {limitOptions.map((option) => (
          <option value={option} key={option}>{option} coins</option>
        ))}
      </select>
    </div>

    <div className="controls">
      <label htmlFor="sort">Sort by</label>
      <select
        name="sort"
        id="sort"
        value={sortBy}
        onChange={(event) => onSortChange(event.target.value)}
      >
        {sortOptions.map(([value, label]) => (
          <option value={value} key={value}>{label}</option>
        ))}
      </select>
    </div>
  </div>
);

export default MarketControls;
