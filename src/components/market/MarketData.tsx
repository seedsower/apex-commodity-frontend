import { useEffect, useState } from 'react';

// Mock data for order book
const mockOrderBook = {
  bids: [
    { price: 198.5, size: 12.5, total: 12.5 },
    { price: 198.3, size: 8.2, total: 20.7 },
    { price: 198.1, size: 15.0, total: 35.7 },
    { price: 197.9, size: 5.5, total: 41.2 },
    { price: 197.6, size: 10.2, total: 51.4 },
  ],
  asks: [
    { price: 199.2, size: 7.8, total: 7.8 },
    { price: 199.5, size: 10.5, total: 18.3 },
    { price: 199.8, size: 12.0, total: 30.3 },
    { price: 200.1, size: 8.5, total: 38.8 },
    { price: 200.5, size: 14.2, total: 53.0 },
  ],
};

// Mock data for price chart
const mockPriceData = [
  { time: '09:00', price: 195.2 },
  { time: '10:00', price: 196.8 },
  { time: '11:00', price: 197.5 },
  { time: '12:00', price: 198.3 },
  { time: '13:00', price: 197.9 },
  { time: '14:00', price: 198.7 },
  { time: '15:00', price: 199.2 },
];

export const MarketData = () => {
  const [activeTab, setActiveTab] = useState<'orderbook' | 'trades'>('orderbook');
  const [priceData, setPriceData] = useState(mockPriceData);
  
  // In a real app, you would fetch this data from the APex Commodity API
  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      // This would be an API call in a real app
      console.log('Fetching updated market data...');
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  // Calculate max total for scaling the order book bars
  const maxTotal = Math.max(
    ...mockOrderBook.bids.map(b => b.total),
    ...mockOrderBook.asks.map(a => a.total)
  );

  return (
    <div className="bg-gray-800 rounded-lg p-6 shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">APEX/USDC</h3>
        <div className="text-2xl font-bold text-green-400">$199.20 <span className="text-sm text-green-400">+1.25%</span></div>
      </div>
      
      {/* Price chart placeholder */}
      <div className="h-48 bg-gray-900 rounded-md mb-6 p-4">
        <div className="flex justify-between h-full">
          {priceData.map((data, i) => {
            const height = ((data.price - 195) / 6) * 100; // Scale for demo
            return (
              <div key={i} className="flex flex-col items-center h-full">
                <div 
                  className="w-2 bg-blue-500 rounded-t-sm"
                  style={{ height: `${height}%` }}
                />
                <span className="text-xs text-gray-400 mt-1">{data.time}</span>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Tabs */}
      <div className="flex border-b border-gray-700 mb-4">
        <button
          className={`px-4 py-2 font-medium text-sm ${
            activeTab === 'orderbook'
              ? 'text-blue-400 border-b-2 border-blue-500'
              : 'text-gray-400 hover:text-white'
          }`}
          onClick={() => setActiveTab('orderbook')}
        >
          Order Book
        </button>
        <button
          className={`px-4 py-2 font-medium text-sm ${
            activeTab === 'trades'
              ? 'text-blue-400 border-b-2 border-blue-500'
              : 'text-gray-400 hover:text-white'
          }`}
          onClick={() => setActiveTab('trades')}
        >
          Trades
        </button>
      </div>
      
      {activeTab === 'orderbook' ? (
        <div className="space-y-4">
          {/* Order Book */}
          <div className="space-y-1">
            <div className="grid grid-cols-3 text-xs text-gray-400 pb-1 border-b border-gray-700">
              <div>Price (USDC)</div>
              <div className="text-right">Size</div>
              <div className="text-right">Total</div>
            </div>
            
            {/* Asks */}
            {mockOrderBook.asks.map((ask, i) => (
              <div key={`ask-${i}`} className="relative">
                <div 
                  className="absolute top-0 right-0 h-full bg-red-900 bg-opacity-30"
                  style={{ width: `${(ask.total / maxTotal) * 100}%` }}
                />
                <div className="grid grid-cols-3 text-sm relative z-10">
                  <div className="text-red-400">{ask.price.toFixed(1)}</div>
                  <div className="text-right">{ask.size.toFixed(2)}</div>
                  <div className="text-right">{ask.total.toFixed(1)}</div>
                </div>
              </div>
            ))}
            
            {/* Spread */}
            <div className="text-center py-2 text-xs text-gray-400">
              Spread: 0.7 (0.35%)
            </div>
            
            {/* Bids */}
            {mockOrderBook.bids.map((bid, i) => (
              <div key={`bid-${i}`} className="relative">
                <div 
                  className="absolute top-0 right-0 h-full bg-green-900 bg-opacity-30"
                  style={{ width: `${(bid.total / maxTotal) * 100}%` }}
                />
                <div className="grid grid-cols-3 text-sm relative z-10">
                  <div className="text-green-400">{bid.price.toFixed(1)}</div>
                  <div className="text-right">{bid.size.toFixed(2)}</div>
                  <div className="text-right">{bid.total.toFixed(1)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-8 text-gray-400">
          Recent trades will appear here
        </div>
      )}
    </div>
  );
};
