import type { FC, ReactNode } from 'react';
import { useMemo, useState } from 'react';
import { ConnectionProvider, WalletProvider, useWallet } from '@solana/wallet-adapter-react';
import { WalletModalProvider as BaseWalletModalProvider } from '@solana/wallet-adapter-react-ui';
import { PhantomWalletAdapter, SolflareWalletAdapter } from '@solana/wallet-adapter-wallets';
import { CustomWalletModal } from '@/components/CustomWalletModal';

// Import the CSS directly (Vite will handle this properly)
import '@solana/wallet-adapter-react-ui/styles.css';

// Custom WalletModalProvider to replace the default one
const WalletModalProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const { wallets } = useWallet();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <BaseWalletModalProvider>
      {children}
      <CustomWalletModal 
        open={isOpen} 
        onOpenChange={setIsOpen} 
        wallets={wallets} 
      />
    </BaseWalletModalProvider>
  );
};

export const WalletContextProvider: FC<{ children: ReactNode }> = ({ children }) => {
  // The network can be set to 'devnet', 'testnet', or 'mainnet-beta'.
  const network = 'http://localhost:8899'; // Local validator

  // You can also provide a custom RPC endpoint.
  const endpoint = useMemo(() => network, [network]);

  // @solana/wallet-adapter-wallets includes all the adapters but supports tree shaking and lazy loading --
  // Only the wallets you configure here will be compiled into your application, and only the dependencies
  // of wallets that your users connect to will be loaded.
  const wallets = useMemo(
    () => [
      new PhantomWalletAdapter(),
      new SolflareWalletAdapter(),
    ],
    [network]
  );

  return (
    <ConnectionProvider endpoint={endpoint}>
      <WalletProvider wallets={wallets} autoConnect>
        <WalletModalProvider>
          {children}
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
};

export * from '@solana/wallet-adapter-react';
