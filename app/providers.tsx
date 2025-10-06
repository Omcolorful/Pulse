'use client';

import '@rainbow-me/rainbowkit/styles.css';
import { RainbowKitProvider, getDefaultConfig, darkTheme } from '@rainbow-me/rainbowkit';
// STEP 1: Import the specific wallet connectors you want
import {
  metaMaskWallet,
  coinbaseWallet,
  walletConnectWallet,
  xdefiWallet, // <-- Import for Crypto.com DeFi Wallet
} from '@rainbow-me/rainbowkit/wallets';
import { WagmiProvider, http } from 'wagmi';
import type { Chain } from 'wagmi/chains';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Custom Cronos chains
const cronos: Chain = {
  id: 25,
  name: 'Cronos',
  nativeCurrency: { name: 'CRO', symbol: 'CRO', decimals: 18 },
  rpcUrls: { default: { http: ['https://evm.cronos.org'] } },
};

const cronosTestnet: Chain = {
  id: 338,
  name: 'Cronos Testnet',
  nativeCurrency: { name: 'tCRO', symbol: 'tCRO', decimals: 18 },
  rpcUrls: { default: { http: ['https://evm-t3.cronos.org'] } },
};

export const config = getDefaultConfig({
  appName: '',
  projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_ID || 'demo',
  chains: [cronosTestnet, cronos],
  transports: {
    [cronosTestnet.id]: http(),
    [cronos.id]: http(),
  },
  // STEP 2: Add the 'wallets' property to customize the wallet list
  wallets: [
    {
      groupName: 'Recommended',
      wallets: [
        metaMaskWallet,
        coinbaseWallet, // This includes Coinbase's "Smart Wallet"
        xdefiWallet,     // <-- Add the DeFi Wallet here
        walletConnectWallet, // Allows connection from many mobile wallets, including the main Crypto.com App
      ],
    },
  ],
  ssr: true,
});

const queryClient = new QueryClient();

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider initialChain={cronosTestnet} theme={darkTheme()}>
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}