import { test } from "node:test";
import assert from "node:assert/strict";
import { expectancy, medianPnl, pnl,winRate, type Trade } from "./trades.ts";

const win: Trade = { side: "long", entry: 100, exit: 110, quantity: 2, fees: 1 };
const loss: Trade = { side: "short", entry: 50, exit: 55, quantity: 1 };

test("pnl counts direction, quantity and fees", () => {
  assert.equal(pnl(win), 19);
  assert.equal(pnl(loss), -5);
});

test("winRate is the share of profitable trades", () => {
  assert.equal(winRate([win, loss]), 0.5);
  assert.equal(winRate([]), 0);
});

test("expectancy is the average result", () => {
  assert.equal(expectancy([win, loss]), 7);
  assert.equal(expectancy([]), 0);
});

// A long trade of one unit from 100, so its pnl equals `result`.
const withPnl = (result: number): Trade => ({ side: "long", entry: 100, exit: 100 + result, quantity: 1 });

test("medianPnl is zero for no trades", () => {
  assert.equal(medianPnl([]), 0);
});

test("medianPnl takes the middle value of an odd count", () => {
  assert.equal(medianPnl([10, -5, 2].map(withPnl)), 2);
});

test("medianPnl averages the two middle values of an even count", () => {
  assert.equal(medianPnl([100, -5, 9, 2].map(withPnl)), 5.5);
});
