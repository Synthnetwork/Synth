import { Hono } from 'hono';
import { z } from 'zod';
import type { AppEnv } from '../auth.js';
import { allModels, db, model, q, tx, zModel } from '../db.js';
import { act, fmtQty, fmtUsd } from '../ledger.js';
import { cancelOrder, execBuy, execSell, marketDetail, marketSummary, placeOrder, quoteBuy, swapPlan } from '../market.js';
import { ApiError, body, zQty } from '../util.js';

export const trade = new Hono<AppEnv>();

trade.get('/markets', async (c) => c.json(await Promise.all(allModels().map(marketSummary))));
trade.get('/markets/:model', async (c) => c.json(await marketDetail(model(c.req.param('model')))));

trade.get('/orders', async (c) => c.json(
  await q("SELECT id, model, side, qty, price, filled, created_at FROM orders WHERE user_id=$1 AND status='open' ORDER BY created_at DESC", [c.get('uid')])
));

trade.post('/orders', async (c) => {
  const o = await body(c, z.object({
    model: zModel, side: z.enum(['buy', 'sell']), type: z.enum(['market', 'limit']), qty: zQty,
    priceUsdPerM: z.number().positive().optional(),
  }));
  const uid = c.get('uid'), name = model(o.model).name;
  return c.json(await tx(async (t) => {
    const r = await placeOrder(t, uid, o);
    if (r.fills.qty) await act(t, uid, o.side, `${o.side === 'buy' ? 'Bought' : 'Sold'} ${fmtQty(r.fills.qty)} ${name} for ${fmtUsd(r.fills.value)}`);
    if (r.order) await act(t, uid, o.side, `${o.side === 'buy' ? 'Bid' : 'Ask'} ${fmtQty(r.order.qty - r.order.filled)} ${name} at ${fmtUsd(r.order.price)} / 1M`);
    return r;
  }));
});

trade.post('/orders/quote', async (c) => {
  const b = await body(c, z.object({ model: zModel, qty: zQty }));
  return c.json(await quoteBuy(c.get('uid'), b.model, b.qty));
});

trade.delete('/orders/:id', async (c) => c.json(await tx((t) => cancelOrder(t, c.get('uid'), c.req.param('id')))));

const zSwap = z.object({ from: zModel, to: zModel, qty: zQty });

trade.post('/swap/quote', async (c) => {
  const b = await body(c, zSwap);
  const { sell, buy, usdOut } = await swapPlan(db(), c.get('uid'), model(b.from), model(b.to), b.qty, false);
  const got = buy.book + buy.rest;
  return c.json({
    sold: { qty: b.qty, value: usdOut, venues: { book: sell.book, redeem: sell.rest } },
    bought: { qty: got, value: buy.bookValue + buy.restValue, venues: { book: buy.book, issue: buy.rest } },
    rate: got / b.qty,
  });
});

trade.post('/swap', async (c) => {
  const b = await body(c, zSwap.extend({ minOut: z.number().int().min(0) }));
  const uid = c.get('uid');
  const from = model(b.from), to = model(b.to);
  return c.json(await tx(async (t) => {
    const { sell, buy, usdOut } = await swapPlan(t, uid, from, to, b.qty, true);
    const got = buy.book + buy.rest;
    if (got < b.minOut) throw new ApiError(409, 'slippage', 'The price moved. Check the new quote and try again.');
    await execSell(t, uid, from, sell, 'swap', true);
    await execBuy(t, uid, to, buy, 'swap', true);
    await act(t, uid, 'swap', `Swapped ${fmtQty(b.qty)} ${from.name} for ${fmtQty(got)} ${to.name}`);
    return { sold: { qty: b.qty, value: usdOut }, bought: { qty: got } };
  }));
});
