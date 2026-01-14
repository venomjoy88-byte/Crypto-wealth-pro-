
import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  ShieldAlert, 
  Wallet, 
  TrendingUp, 
  Cpu, 
  Users, 
  Lock, 
  Menu, 
  X,
  ChevronRight,
  Zap
} from 'lucide-react';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Manipulation from './pages/Manipulation';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Terminal', path: '/', icon: Zap },
    { name: 'Vault', path: '/dashboard', icon: Wallet },
    { name: 'Protocol', path: '/manipulation', icon: Cpu },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-lg flex items-center justify-center neon-border group-hover:scale-110 transition-transform">
                <span className="mono text-xs font-bold">NV</span>
              </div>
              <span className="text-xl font-bold tracking-tighter text-white neon-text-cyan">NEONVAULT</span>
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="flex items-baseline space-x-4">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                      isActive 
                        ? 'text-cyan-400 bg-cyan-500/10 border border-cyan-500/30' 
                        : 'text-slate-400 hover:text-cyan-300 hover:bg-slate-900'
                    }`}
                  >
                    <Icon size={16} />
                    <span>{link.name}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-950 border-b border-cyan-500/20">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center space-x-3 text-slate-300 hover:bg-cyan-500/10 hover:text-cyan-400 block px-3 py-4 rounded-md text-base font-medium border-l-2 border-transparent hover:border-cyan-500"
                >
                  <Icon size={20} />
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
};

const DisclaimerBar = () => (
  <div className="bg-red-500/10 border-b border-red-500/30 py-1 text-center">
    <p className="text-[10px] mono text-red-400 uppercase tracking-widest flex items-center justify-center gap-2">
      <ShieldAlert size={10} /> 
      Fictional Story Universe - Non-Real Asset Simulation - Experimental Node
      <ShieldAlert size={10} />
    </p>
  </div>
);

const Footer = () => (
  <footer className="bg-slate-950 border-t border-slate-900 py-12 px-6">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
      <div className="col-span-1 md:col-span-2">
        <div className="flex items-center space-x-2 mb-4">
          <div className="w-6 h-6 bg-cyan-600 rounded flex items-center justify-center text-[10px] font-bold">NV</div>
          <span className="text-lg font-bold text-white tracking-widest">NEONVAULT</span>
        </div>
        <p className="text-slate-500 text-sm max-w-sm mb-6">
          The premier high-yield synthesis platform for the elite investors of the Neo-Genesis Sector. 
          Unlocking capital through chaotic intelligence since 2084.
        </p>
        <div className="text-[10px] mono text-red-500/60 uppercase">
          Part of the 'Synthetic Horizon' Thriller Universe
        </div>
      </div>
      <div>
        <h4 className="text-cyan-400 text-xs font-bold uppercase mb-4 tracking-widest">Protocol</h4>
        <ul className="space-y-2 text-slate-400 text-sm">
          <li><Link to="/manipulation" className="hover:text-cyan-300">Arbitrage Logic</Link></li>
          <li><a href="#" className="hover:text-cyan-300">Neural Connectors</a></li>
          <li><a href="#" className="hover:text-cyan-300">Asset Cloaking</a></li>
        </ul>
      </div>
      <div>
        <h4 className="text-purple-400 text-xs font-bold uppercase mb-4 tracking-widest">Legals</h4>
        <ul className="space-y-2 text-slate-400 text-sm">
          <li><a href="#" className="hover:text-purple-300">Ghost Clause</a></li>
          <li><a href="#" className="hover:text-purple-300">Risk Deletion</a></li>
          <li><a href="#" className="hover:text-purple-300">Dark Terms</a></li>
        </ul>
      </div>
    </div>
    <div className="mt-12 text-center text-slate-700 text-xs">
      &copy; 2084 NeonVault Syndicate. For narrative purposes only.
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen flex flex-col pt-16">
      <DisclaimerBar />
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/manipulation" element={<Manipulation />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
