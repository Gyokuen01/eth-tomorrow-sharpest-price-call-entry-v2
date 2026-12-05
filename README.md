# ETH Tomorrow: Sharpest Price Call Wins $3 — Entry v2

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![Gate: 1-600 chars](https://img.shields.io/badge/gate-1--600_chars-pass-brightgreen)](#entry)

One short forecast about where ETH trades over the next day: a price call,
the thesis behind it, and the level at which the idea is wrong.

## Entry

> ETH $1,380 tomorrow. The Dec 4-5 flush ($1,622 high to $1,313 low, cheapest since Jan 2023) liquidated $3.55B in 24 hours — $2.03B of longs in a single hour — and drove daily RSI below 18. Forced sellers are spent; ETF outflows are steady, not accelerating. On thin Sunday liquidity, short-covering lifts ETH back to the $1,380 shelf, the midpoint of the flush. Wrong if ETH closes below $1,300: that breaks the overnight low shelf and reopens $1,250, then $1,000.

- **Call:** ETH $1,380 tomorrow (Sunday 6 Dec 2026).
- **Thesis:** the Dec 4–5 liquidation cascade flushed forced sellers ($3.55B liquidated in 24h, $2.03B of longs in one hour, daily RSI under 18); on thin Sunday liquidity, short-covering bounces ETH back to the $1,380 shelf, the midpoint of the flush.
- **Invalidation:** a daily close below $1,300 breaks the overnight low shelf and reopens $1,250, then $1,000.

## Why v2 (revisi dari v1)

- v1 called ETH $1,420 with invalidation below $1,241. By 6 Dec ~04:00 WIB ETH traded ~$1,316 — the v1 call sat ~8% above the market and its invalidation ($1,241) sat below the actual flush low ($1,243.2 on Binance, $1,313 on Coinbase), so it was barely checkable.
- v2 re-anchors to fresh data: the Dec 4–5 flush, the $3.55B liquidation cascade, RSI under 18, and 14 straight sessions of spot-ETF outflows ($957M, 16 Nov–4 Dec).
- v2 tightens the invalidation to a close below $1,300 — a real, nearby shelf instead of a level already nearly touched.

## Run

```sh
node main.ts
```

Prints the entry text deterministically plus the character count and the
1–600 character gate result. Exits non-zero if the gate fails.

## Sources (6 Dec 2026)

- Binance ETH/USDT via Finnhub: $1,317.88 at 5 Dec 20:52 UTC; day range $1,243.2–$1,544.4, −14.14%.
- Coinbase low $1,313.14 overnight into 5 Dec — lowest since January 2023 (CryptoCompass / europeays).
- CoinGlass via CryptoCompass: ~$2.29B liquidated in the hour around 23:00 UTC 4 Dec ($2.03B longs); ~$3.55B over 24h across 448,643 traders; ~$604M ETH liquidations in 24h.
- Farside Investors via CoinPaper: US spot ETH ETFs, $70M net outflow 4 Dec — 14th straight outflow session; $957.4M withdrawn 16 Nov–4 Dec.
- Daily RSI below 18 (CoinPaper).

## License

MIT — see [LICENSE](LICENSE).
