import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';

export const Header = () => {
  return (
    <header className="bg-gray-900 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <h1 className="text-2xl font-bold">APex Commodity</h1>
        </div>
        <div className="flex items-center space-x-4">
          <WalletMultiButton className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded" />
        </div>
      </div>
    </header>
  );
};
