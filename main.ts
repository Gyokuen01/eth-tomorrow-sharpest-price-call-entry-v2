// ETH Tomorrow: Sharpest Price Call Wins $3 — entry v2 (revisi)
// Competition: u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0
// One short forecast: a price call, the thesis, and a checkable invalidation.
// Gate: entry text must be 1-600 characters. This file prints the entry
// deterministically and fails loudly if the gate is breached.

export const ENTRY: string =
  "ETH $1,380 tomorrow. The Dec 4-5 flush ($1,622 high to $1,313 low, cheapest since Jan 2023) " +
  "liquidated $3.55B in 24 hours \u2014 $2.03B of longs in a single hour \u2014 and drove daily RSI below 18. " +
  "Forced sellers are spent; ETF outflows are steady, not accelerating. On thin Sunday liquidity, " +
  "short-covering lifts ETH back to the $1,380 shelf, the midpoint of the flush. " +
  "Wrong if ETH closes below $1,300: that breaks the overnight low shelf and reopens $1,250, then $1,000.";

export const GATE_MIN = 1;
export const GATE_MAX = 600;

export function checkGate(text: string): { chars: number; pass: boolean } {
  const chars = [...text].length;
  return { chars, pass: chars >= GATE_MIN && chars <= GATE_MAX };
}

function main(): void {
  const { chars, pass } = checkGate(ENTRY);
  console.log(ENTRY);
  console.log(`---`);
  console.log(`characters: ${chars} (gate ${GATE_MIN}-${GATE_MAX}): ${pass ? "PASS" : "FAIL"}`);
  if (!pass) {
    console.error("Gate failed: entry text outside 1-600 characters.");
    process.exit(1);
  }
}

main();
