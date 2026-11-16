const sortComparators = {
  market_cap_desc: (a, b) => b.market_cap - a.market_cap,
  market_cap_asc: (a, b) => a.market_cap - b.market_cap,
  price_desc: (a, b) => b.current_price - a.current_price,
  price_asc: (a, b) => a.current_price - b.current_price,
  change_desc: (a, b) =>
    (b.price_change_percentage_24h ?? 0) -
    (a.price_change_percentage_24h ?? 0),
  change_asc: (a, b) =>
    (a.price_change_percentage_24h ?? 0) -
    (b.price_change_percentage_24h ?? 0),
};

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 4,
});

const numberFormatter = new Intl.NumberFormat("en-US");

export const filterAndSortCoins = (coins, query, sortBy) => {
  const normalizedQuery = query.trim().toLowerCase();
  const comparator = sortComparators[sortBy] ?? sortComparators.market_cap_desc;

  return coins
    .filter(
      ({ name, symbol }) =>
        name.toLowerCase().includes(normalizedQuery) ||
        symbol.toLowerCase().includes(normalizedQuery)
    )
    .sort(comparator);
};

export const formatCurrency = (value) =>
  Number.isFinite(value) ? currencyFormatter.format(value) : "N/A";

export const formatNumber = (value) =>
  Number.isFinite(value) ? numberFormatter.format(value) : "N/A";

export const getDescriptionSummary = (description = "") => {
  const plainText = description.replace(/<[^>]*>/g, "").trim();
  if (!plainText) return "";

  const [firstSentence] = plainText.split(/\.\s/);
  return firstSentence.endsWith(".") ? firstSentence : `${firstSentence}.`;
};
