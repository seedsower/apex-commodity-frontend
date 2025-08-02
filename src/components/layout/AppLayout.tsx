import React from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import Link from 'next/link';

const navItems = [
  { name: 'Trade', path: '/trade', icon: '📊' },
  { name: 'Portfolio', path: '/portfolio', icon: '💼' },
  { name: 'History', path: '/history', icon: '📜' },
  { name: 'Markets', path: '/markets', icon: '📈' },
  { name: 'Staking', path: '/staking', icon: '💰' },
  { name: 'Governance', path: '/governance', icon: '🏛️' },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);

  return (
    <div className="flex h-screen bg-bg-primary text-text-primary overflow-hidden">
      <Head>
        <title>APex Commodity | Decentralized Trading</title>
        <meta name="description" content="Trade commodities on Solana with APex Commodity" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Sidebar */}
      <aside 
        className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-bg-secondary border-r border-border transition-all duration-300 flex flex-col`}
      >
        <div className="p-4 border-b border-border">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-primary font-bold">
              A
            </div>
            {isSidebarOpen && <span className="text-xl font-bold">APex</span>}
          </Link>
        </div>
        
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-2 px-2">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  href={item.path}
                  className={`flex items-center p-3 rounded-lg transition-colors ${
                    router.pathname === item.path
                      ? 'bg-bg-primary text-accent'
                      : 'text-text-secondary hover:bg-bg-primary hover:text-text-primary'
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  {isSidebarOpen && <span className="ml-3">{item.name}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        
        <div className="p-4 border-t border-border">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-full flex items-center p-2 rounded-lg hover:bg-bg-primary transition-colors"
          >
            <span className="text-xl">{isSidebarOpen ? '◀' : '▶'}</span>
            {isSidebarOpen && <span className="ml-3">Collapse</span>}
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-bg-secondary border-b border-border h-16 flex items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-semibold">Trade</h1>
            <div className="flex items-center space-x-2 text-sm text-text-secondary">
              <span>BTC-PERP</span>
              <span className="text-success">$42,864.20</span>
              <span className="text-error">-2.34%</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search markets..."
                className="bg-bg-primary border border-border rounded-lg px-4 py-2 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 w-64"
              />
              <svg
                className="absolute left-3 top-2.5 h-4 w-4 text-text-tertiary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-full bg-accent flex items-center justify-center text-primary font-medium">
                U
              </div>
              <WalletMultiButton className="!bg-accent !text-primary hover:!bg-accent/90 !font-medium !rounded-lg" />
            </div>
          </div>
        </header>

        {/* Main content area */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
