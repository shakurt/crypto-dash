# Crypto Dash

A cryptocurrency dashboard built with React and Chart.js for a university Engineering Economics course.

**Live demo:** [Open on Vercel](https://crypto-dash-one-sigma.vercel.app)

## Overview

Created for a university Engineering Economics course to explore cryptocurrency market data through a responsive dashboard.

## Features

- Browse prices, market capitalization, and 24-hour changes.
- Search and sort currencies and change the result count.
- Open coin details and seven-day price charts.
- Show loading and error states for API requests.

## Tech stack

React 19, JavaScript, Vite, React Router, Chart.js, CoinGecko API, CSS.

## Run locally

Use Node.js 22.12 or newer and npm.

```sh
git clone https://github.com/ThePrimeShak/crypto-dash.git
cd crypto-dash
npm ci
npm run dev
```

Set `VITE_API_URL` to the CoinGecko markets endpoint, including the required quote-currency query, and `VITE_COIN_API_URL` to its coin-details base endpoint in `.env.local`. Restart Vite after changing these values.

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Check code with ESLint |

## Project structure

- `src/` — dashboard pages, components, hooks, and API services.
- `public/` — static assets.

## Scope and limitations

Market data depends on CoinGecko availability and rate limits. Displayed prices are informational.

## Author

Built by [ThePrimeShak](https://github.com/ThePrimeShak) · [LinkedIn](https://www.linkedin.com/in/theprimeshak/).
