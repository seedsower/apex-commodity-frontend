import { useConnection, useWallet } from '@solana/wallet-adapter-react';
import { PublicKey } from '@solana/web3.js';
import { useState, useEffect } from 'react';
import { TradingView } from './trading/TradingView';
import { MarketData } from './market/MarketData';

export const Dashboard = () => {
  const { connection } = useConnection();
  const { publicKey } = useWallet();
  const [balance, setBalance] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<'trade' | 'portfolio'>('trade');

  useEffect(() => {
    if (!publicKey) return;

    const fetchBalance = async () => {
      try {
        const balance = await connection.getBalance(publicKey);
        setBalance(balance / 1e9); // Convert lamports to SOL
      } catch (error) {
        console.error('Error fetching balance:', error);
      }
    };

    fetchBalance();
    const interval = setInterval(fetchBalance, 5000); // Refresh every 5 seconds

    return () => clearInterval(interval);
  }, [publicKey, connection]);

  return (
    <div className="container mx-auto p-4">
      <div className="bg-gray-800 rounded-lg p-6 shadow-lg">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">APex Commodity</h2>
          {publicKey && (
            <div className="bg-gray-700 px-4 py-2 rounded-lg">
              <span className="text-sm text-gray-300">Balance: </span>
              <span className="font-medium">{balance.toFixed(4)} SOL</span>
            </div>
          )}
        </div>
        
        {publicKey ? (
          <div className="space-y-6">
            {/* Navigation Tabs */}
            <div className="flex border-b border-gray-700">
              <button
                className={`px-4 py-2 font-medium text-sm ${
                  activeTab === 'trade'
                    ? 'text-blue-400 border-b-2 border-blue-500'
                    : 'text-gray-400 hover:text-white'
                }`}
                onClick={() => setActiveTab('trade')}
              >
                Trade
              </button>
              <button
                className={`px-4 py-2 font-medium text-sm ${
                  activeTab === 'portfolio'
                    ? 'text-blue-400 border-b-2 border-blue-500'
                    : 'text-gray-400 hover:text-white'
                }`}
                onClick={() => setActiveTab('portfolio')}
              >
                Portfolio
              </button>
            </div>
            
            {activeTab === 'trade' ? (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Market Data */}
                <div className="lg:col-span-2">
                  <MarketData />
                </div>
                
                {/* Right Column - Trading Form */}
                <div>
                  <TradingView />
                </div>
              </div>
            ) : (
              <div className="bg-gray-700 p-6 rounded-lg">
                <h3 className="text-lg font-medium mb-4">Your Portfolio</h3>
                <div className="text-center py-8 text-gray-400">
                  Portfolio overview will be displayed here
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="max-w-md mx-auto">
              <h3 className="text-xl font-medium text-gray-200 mb-4">Connect Your Wallet</h3>
              <p className="text-gray-400 mb-6">Connect your Solana wallet to start trading on APex Commodity</p>
              <div className="flex justify-center">
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-md">
                  Connect Wallet
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
