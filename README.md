# KoinX - Tax Loss Harvesting Tool

A responsive React application that helps users simulate tax loss harvesting by selecting crypto holdings and visualising the impact on their capital gains in real-time.

## Screenshots

> Run the app locally to see the UI in action.

## Setup Instructions

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Tech Stack

- React 19 + Vite
- Tailwind CSS v4
- Context API for state management
- Mock APIs via in-app Promises (no external server needed)

## Features

- Pre vs After Harvesting capital gains cards (STCG + LTCG)
- Real-time updates on checkbox selection
- "You're going to save ₹X" banner when harvesting reduces tax
- Holdings table with select all / deselect all
- View All / View Less toggle for holdings
- Skeleton loaders during data fetch
- Mobile responsive layout
- Coin logo fallback on image error

## Assumptions

- Tax savings banner is shown only when post-harvesting realised gains are strictly less than pre-harvesting realised gains.
- Gains from selected holdings are added to profits (if positive) or losses (if negative) in the respective STCG/LTCG buckets.
- `totalHolding` is used as the "Amount to Sell" when a row is selected.
- Holdings are sorted in the order provided by the API (no additional sorting applied since the data is already varied).
