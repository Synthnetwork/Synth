// Privy sign-in for the Synth app. Built to web/app/privy.js with `npm run build:web`; loaded only when the server runs AUTH_MODE=privy.
import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { PrivyProvider, usePrivy, useWallets } from '@privy-io/react-auth';
import { base, baseSepolia } from 'viem/chains';

let state = null;
const listeners = new Set();

function Bridge() {
  const privy = usePrivy();
  const { wallets } = useWallets();
  useEffect(() => {
    state = { ...privy, wallets };
    listeners.forEach((f) => f(state));
  }, [privy.ready, privy.authenticated, privy.user, wallets]);
  return null;
}

export function startPrivy({ appId, chainId, logo }) {
  const chain = chainId === base.id ? base : baseSepolia;
  const el = document.createElement('div');
  document.body.appendChild(el);
  createRoot(el).render(
    <PrivyProvider
      appId={appId}
      config={{
        loginMethods: ['email', 'google', 'wallet'],
        appearance: { theme: 'dark', accentColor: '#7B5CFF', logo },
        embeddedWallets: { ethereum: { createOnLogin: 'users-without-wallets' } },
        defaultChain: chain,
        supportedChains: [chain],
      }}
    >
      <Bridge />
    </PrivyProvider>,
  );
  return {
    onChange(f) { listeners.add(f); if (state) f(state); },
    get current() { return state; },
  };
}
