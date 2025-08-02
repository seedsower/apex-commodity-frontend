import { useWallet } from '@solana/wallet-adapter-react';
import type { Wallet } from '@solana/wallet-adapter-react';
import { WalletReadyState } from '@solana/wallet-adapter-base';
import type { WalletName } from '@solana/wallet-adapter-base';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

type CustomWalletModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  wallets: Wallet[];
};

export function CustomWalletModal({ open, onOpenChange, wallets }: CustomWalletModalProps) {
  const { select } = useWallet();

  const handleWalletSelect = (walletName: WalletName) => {
    select(walletName);
    onOpenChange(false);
  };

  // Group wallets by name to handle duplicates
  const walletGroups = (wallets || []).reduce<Record<string, Wallet[]>>((groups, wallet) => {
    if (wallet?.adapter?.name) {
      const name = wallet.adapter.name;
      if (!groups[name]) {
        groups[name] = [];
      }
      groups[name].push(wallet);
    }
    return groups;
  }, {});

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Select a wallet</DialogTitle>
        </DialogHeader>
        <div className="space-y-2">
          {Object.entries(walletGroups).map(([name, walletGroup]) =>
            walletGroup.map((wallet, index) => {
              const isInstalled = wallet.adapter.readyState === WalletReadyState.Installed;
              const isLoadable = wallet.adapter.readyState === WalletReadyState.Loadable;
              const isUnsupported = !isInstalled && !isLoadable;

              return (
                <Button
                  key={`${wallet.adapter.name}-${index}`}
                  onClick={() => handleWalletSelect(wallet.adapter.name)}
                  disabled={isUnsupported}
                  className="w-full justify-start gap-2"
                  variant="outline"
                >
                  <img
                    src={wallet.adapter.icon}
                    alt={wallet.adapter.name}
                    className="h-6 w-6"
                  />
                  <span>{wallet.adapter.name}{walletGroup.length > 1 ? ` ${index + 1}` : ''}</span>
                  {isUnsupported && <span className="text-xs opacity-50 ml-auto">(Not supported)</span>}
                </Button>
              );
            })
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
