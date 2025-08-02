import './App.css';
import { WalletContextProvider } from './contexts/WalletContext';
import { Header } from './components/layout/Header';
import { Dashboard } from './components/Dashboard';

function App() {
  return (
    <WalletContextProvider>
      <div className="min-h-screen bg-gray-100">
        <Header />
        <main className="py-8">
          <Dashboard />
        </main>
        
        <footer className="bg-gray-900 text-white p-4 mt-8">
          <div className="container mx-auto text-center">
            <p> {new Date().getFullYear()} APex Commodity. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </WalletContextProvider>
  );
}

export default App
