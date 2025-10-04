# Komodo Swaps Leaderboard (Mock)

Dark-themed microsite inspired by [Komodo Wallet](https://komodoplatform.com/en/):

- Real-time updating mock leaderboard (single-page app)
- Analytics plumbing with Amplitude-ready hooks and traffic source attribution

## Getting Started

```bash
npm install
npm run dev
```

Create a `.env` file if you want analytics:

```bash
VITE_AMPLITUDE_API_KEY=your-key
```

## Route

- `/` Leaderboard (mock data updates every ~1.5s)

## Notes

- Replace mock table with backend API once ready.
- `src/lib/analytics.ts` parses UTM params and exposes `track()`.
