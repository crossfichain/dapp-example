import { createConfig, http } from 'wagmi';
import { metaMask } from 'wagmi/connectors';

export const CHAIN_CONFIG = {
  testnet: {
    chanId: 4157,
    name: 'CrossFi Testnet',
    rpcUrls: 'https://rpc.testnet.ms',
    nativeCurrency: {
      name: 'XFI',
      symbol: 'XFI',
      decimals: 18,
    },
  },
  mainnet: {
    chanId: 4158,
    name: 'CrossFi Mainnet',
    rpcUrls: 'https://rpc.mainnet.ms/',
    nativeCurrency: {
      name: 'XFI',
      symbol: 'XFI',
      decimals: 18,
    },
  },
};

export const wagmiConfig = createConfig({
  chains: [
    {
      id: CHAIN_CONFIG.testnet.chanId,
      name: CHAIN_CONFIG.testnet.name,
      rpcUrls: {
        default: { http: [CHAIN_CONFIG.testnet.rpcUrls] },
      },
      nativeCurrency: {
        name: CHAIN_CONFIG.testnet.nativeCurrency.name,
        symbol: CHAIN_CONFIG.testnet.nativeCurrency.symbol,
        decimals: CHAIN_CONFIG.testnet.nativeCurrency.decimals,
      },
    },
    {
      id: CHAIN_CONFIG.mainnet.chanId,
      name: CHAIN_CONFIG.mainnet.name,
      rpcUrls: {
        default: { http: [CHAIN_CONFIG.mainnet.rpcUrls] },
      },
      nativeCurrency: {
        name: CHAIN_CONFIG.mainnet.nativeCurrency.name,
        symbol: CHAIN_CONFIG.mainnet.nativeCurrency.symbol,
        decimals: CHAIN_CONFIG.mainnet.nativeCurrency.decimals,
      },
    },
  ],
  connectors: [metaMask()],
  ssr: true,
  transports: {
    [CHAIN_CONFIG.testnet.chanId]: http(CHAIN_CONFIG.testnet.rpcUrls),
    [CHAIN_CONFIG.mainnet.chanId]: http(CHAIN_CONFIG.mainnet.rpcUrls),
  },
});
