# Introducing Synth: AI credits you can own

<!-- X Article draft. Cover image: logos/social/synth-article-cover.png (5:2).
     Every claim matches the app today (testnet). Update the "testnet" parts at mainnet. -->

Every month, people pay for AI they never fully use. A subscription renews whether you chatted twice or two hundred times. Credits bought for one model sit idle when a better one comes out. And once you've paid, that's it: you can't sell what you didn't use, lend it to someone who needs it, or move it to another model.

Your AI spend behaves like a gym membership. We think it should behave like something you own.

That's why we built Synth.

## What Synth is

Synth is a marketplace for AI model credits. One balance covers DeepSeek, Llama, Qwen and Claude. You chat with them in one place, and the credits behind each model are yours: you can keep them, trade them, rent them out, lend them or give them to your agents.

## Chat first

Synth starts as a chat app. Pick a model and ask anything.

Before your message leaves your device, the browser encrypts it with a fresh key. Synth's server opens it only to pass it to the model, and never saves your prompts or replies. Your chat history lives in your own browser.

We are precise about this on purpose: the server and the model provider still read a message to answer it. Synth's promise is that nothing is stored and nothing is kept, not that no one ever sees it. The full path of a prompt is on our Security page.

## Then put your credits to work

Credits you don't use shouldn't go to waste. Synth gives you six ways to use them:

- **Swap.** Turn one model's credits into another's in a single step, at a quoted minimum.
- **Buy and sell.** Every model has its own order book. Prices always stay between a floor and a list price, so you can always sell back at the floor.
- **Rent.** Need a model for a few hours? Rent credits instead of buying them. Or list yours and get paid while someone else uses them.
- **Lend.** Lend credits you aren't using at the rate you choose. Borrowers lock collateral first.
- **Lease.** Lock a lower price for 30 to 180 days and pay once, up front.
- **Long and short.** Take a view on where a model's price is heading. You see your worst case before you open.

## Built for agents too

AI agents need inference, and someone has to pay for it. Loop gives each agent its own key, a balance you fund and a daily spending limit.

Loop speaks the OpenAI API. Most agents switch over by changing the base URL and the key:

```
curl app.synthnet.work/v1/models
```

The agent pays for its own inference, it can never spend past its daily cap, and you can rotate or revoke its key at any time.

## Try it today

Synth is live on Base Sepolia testnet. Sign in, claim a free $50 test balance, and try every model and every market. It takes under a minute.

It's a testnet, so the balance isn't real money. That's the point: break things, try every market, tell us what's confusing. What you find shapes what we ship next.

**synthnet.work**
