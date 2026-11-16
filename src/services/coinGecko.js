const marketsEndpoint = import.meta.env.VITE_API_URL;
const coinsEndpoint = import.meta.env.VITE_COIN_API_URL;

const createUrl = (endpoint, variableName) => {
  if (!endpoint) {
    throw new Error(`${variableName} is not configured`);
  }

  return new URL(endpoint);
};

const requestJson = async (url, signal) => {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
};

export const getCoins = (limit, signal) => {
  const url = createUrl(marketsEndpoint, "VITE_API_URL");
  url.searchParams.set("order", "market_cap_desc");
  url.searchParams.set("per_page", String(limit));
  url.searchParams.set("page", "1");
  url.searchParams.set("sparkline", "false");

  return requestJson(url, signal);
};

export const getCoinDetails = (coinId, signal) => {
  const url = createUrl(coinsEndpoint, "VITE_COIN_API_URL");
  url.pathname = `${url.pathname.replace(/\/$/, "")}/${encodeURIComponent(coinId)}`;

  return requestJson(url, signal);
};

export const getCoinMarketChart = (coinId, signal) => {
  const url = createUrl(coinsEndpoint, "VITE_COIN_API_URL");
  url.pathname = `${url.pathname.replace(/\/$/, "")}/${encodeURIComponent(coinId)}/market_chart`;
  url.searchParams.set("vs_currency", "usd");
  url.searchParams.set("days", "7");

  return requestJson(url, signal);
};
