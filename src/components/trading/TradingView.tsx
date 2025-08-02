import { useState } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { Settings, BarChart2, Zap, DollarSign, Percent, Hash } from 'lucide-react';

type OrderSide = 'buy' | 'sell';
type OrderMode = 'limit' | 'market' | 'stop' | 'takeProfit' | 'stopLimit';

const orderModes = [
  { id: 'limit', label: 'Limit', icon: <DollarSign size={16} /> },
  { id: 'market', label: 'Market', icon: <Zap size={16} /> },
  { id: 'stop', label: 'Stop', icon: <BarChart2 size={16} /> },
  { id: 'takeProfit', label: 'TP/SL', icon: <Percent size={16} /> },
  { id: 'stopLimit', label: 'Stop Limit', icon: <Hash size={16} /> },
];

export const TradingView = () => {
  const { publicKey } = useWallet();
  const [orderMode, setOrderMode] = useState<OrderMode>('limit');
  const [side, setSide] = useState<OrderSide>('buy');
  const [amount, setAmount] = useState<string>('');
  const [price, setPrice] = useState<string>('');
  const [leverage, setLeverage] = useState<number>(10);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [showSettings, setShowSettings] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!publicKey) return;
    
    setIsSubmitting(true);
    
    try {
      // TODO: Implement order submission logic with APex Commodity SDK
      console.log('Submitting order:', { orderMode, side, amount, price, leverage });
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Reset form
      setAmount('');
      setPrice('');
    } catch (error) {
      console.error('Error placing order:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const sideButtonClass = (buttonSide: OrderSide) => 
    `flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${
      side === buttonSide 
        ? buttonSide === 'buy' 
          ? 'bg-green-500/10 text-green-400 hover:bg-green-500/20' 
          : 'bg-red-500/10 text-red-400 hover:bg-red-500/20'
        : 'bg-bg-secondary hover:bg-bg-tertiary text-text-secondary'
    }`;

  const modeButtonClass = (mode: OrderMode) => 
    `flex items-center justify-center space-x-2 py-2 px-3 text-sm rounded-lg transition-colors ${
      orderMode === mode 
        ? 'bg-bg-primary text-accent border border-border' 
        : 'text-text-secondary hover:bg-bg-tertiary'
    }`;

  return (
    <div className="bg-bg-secondary rounded-xl border border-border overflow-hidden">
      <div className="p-4 border-b border-border flex justify-between items-center">
        <h3 className="font-medium">New Order</h3>
        <div className="flex space-x-2">
          <button 
            type="button" 
            className="p-1.5 rounded-lg hover:bg-bg-primary text-text-secondary hover:text-text-primary transition-colors"
            onClick={() => setShowSettings(!showSettings)}
          >
            <Settings size={18} />
          </button>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="p-4 space-y-4">
        {/* Order Side Toggle */}
        <div className="flex space-x-2 bg-bg-tertiary p-1 rounded-lg">
          <button
            type="button"
            className={sideButtonClass('buy')}
            onClick={() => setSide('buy')}
          >
            <span className="font-semibold">Buy / Long</span>
          </button>
          <button
            type="button"
            className={sideButtonClass('sell')}
            onClick={() => setSide('sell')}
          >
            <span className="font-semibold">Sell / Short</span>
          </button>
        </div>
        
        {/* Order Mode Selector */}
        <div className="grid grid-cols-5 gap-1 bg-bg-tertiary p-1 rounded-lg">
          {orderModes.map((mode) => (
            <button
              key={mode.id}
              type="button"
              className={modeButtonClass(mode.id as OrderMode)}
              onClick={() => setOrderMode(mode.id as OrderMode)}
            >
              {mode.icon}
              <span>{mode.label}</span>
            </button>
          ))}
        </div>
        
        {/* Order Form */}
        <div className="space-y-3">
          {orderMode !== 'market' && (
            <div>
              <div className="flex justify-between text-xs text-text-secondary mb-1">
                <span>Price</span>
                <span className="text-text-tertiary">Mark: $42,864.20</span>
              </div>
              <div className="relative">
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  className="w-full bg-bg-primary border border-border rounded-lg py-2.5 pl-3 pr-10 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent/50"
                  placeholder="0.00"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 text-text-tertiary">
                  <span className="text-sm">USDC</span>
                </div>
              </div>
            </div>
          )}
          
          <div>
            <div className="flex justify-between text-xs text-text-secondary mb-1">
              <span>Amount</span>
              <span className="text-text-tertiary">Available: 1,234.56 USDC</span>
            </div>
            <div className="relative">
              <input
                type="number"
                step="0.01"
                min="0"
                className="w-full bg-bg-primary border border-border rounded-lg py-2.5 pl-3 pr-10 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent/50"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 text-text-tertiary">
                <span className="text-sm">BTC</span>
              </div>
            </div>
          </div>
          
          {/* Leverage Slider */}
          <div className="pt-2">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-text-secondary">Leverage</span>
              <span className="font-medium">{leverage}x</span>
            </div>
            <div className="relative pt-1">
              <input
                type="range"
                min="1"
                max="20"
                value={leverage}
                onChange={(e) => setLeverage(Number(e.target.value))}
                className="w-full h-2 bg-bg-primary rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs mt-1 text-text-tertiary">
                <span>1x</span>
                <span>5x</span>
                <span>10x</span>
                <span>15x</span>
                <span>20x</span>
              </div>
            </div>
          </div>
          
          {/* Order Summary */}
          <div className="space-y-2 pt-2">
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Est. Entry Price</span>
              <span>$42,864.20</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Position Size</span>
              <span>0.00 BTC</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Margin</span>
              <span>0.00 USDC</span>
            </div>
          </div>
          
          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting || !publicKey}
            className={`w-full py-3 rounded-lg font-semibold transition-colors ${
              side === 'buy' 
                ? 'bg-green-500/90 hover:bg-green-500 text-primary' 
                : 'bg-red-500/90 hover:bg-red-500 text-primary'
            } ${isSubmitting || !publicKey ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {!publicKey ? 'Connect Wallet' : isSubmitting ? 'Processing...' : side === 'buy' ? 'Long BTC' : 'Short BTC'}
          </button>
          
          {/* Advanced Settings */}
          {showSettings && (
            <div className="pt-4 mt-4 border-t border-border">
              <h4 className="text-sm font-medium mb-3">Advanced</h4>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs text-text-secondary mb-1">
                    <span>Execution</span>
                  </div>
                  <select className="w-full bg-bg-primary border border-border rounded-lg py-2.5 px-3 text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-accent/50">
                    <option>Default (Post Only)</option>
                    <option>IOC</option>
                    <option>FOK</option>
                  </select>
                </div>
                <div>
                  <div className="flex justify-between text-xs text-text-secondary mb-1">
                    <span>Reduce Only</span>
                    <div className="flex items-center">
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-8 h-4 bg-bg-primary rounded-full peer peer-checked:after:translate-x-4 after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-accent after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-accent/20"></div>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </form>
    </div>
  );
};
