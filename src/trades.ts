/** A closed trade. Prices are per unit; fees are the total paid for the trade. */
export interface Trade {
  side: "long" | "short";
  entry: number;
  exit: number;
  quantity: number;
  fees?: number;
}

/** Profit or loss of one trade after fees. */
export function pnl(trade: Trade): number {
  const move = trade.side === "long" ? trade.exit - trade.entry : trade.entry - trade.exit;
  return move * trade.quantity - (trade.fees ?? 0);
}

/** Share of trades with a positive result, from 0 to 1. Zero when there are no trades. */
export function winRate(trades: readonly Trade[]): number {
  if (trades.length === 0) return 0;
  return trades.filter((t) => pnl(t) > 0).length / trades.length;
}

/** Average result per trade. Zero when there are no trades. */
export function expectancy(trades: readonly Trade[]): number {
  if (trades.length === 0) return 0;
  return trades.reduce((sum, t) => sum + pnl(t), 0) / trades.length;
}

/** Median result of the trades. The mean of the two middle values for an even count, zero when there are no trades. */
export function medianPnl(trades: readonly Trade[]): number {
  if (trades.length === 0) return 0;
  const results = trades.map(pnl).sort((a, b) => a - b);
  const mid = Math.floor(results.length / 2);
  if (results.length % 2 === 1) return results[mid]!;
  return (results[mid - 1]! + results[mid]!) / 2;
}
