
import React, { useState } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { 
  TrendingUp, 
  ArrowUp, 
  ArrowDown, 
  Wallet, 
  Settings, 
  Activity, 
  RefreshCcw,
  PlusCircle,
  ArrowDownCircle,
  Zap,
  LayoutGrid
} from 'lucide-react';

const data = [
  { name: '00:00', value: 4200 },
  { name: '04:00', value: 4800 },
  { name: '08:00', value: 4600 },
  { name: '12:00', value: 5400 },
  { name: '16:00', value: 5100 },
  { name: '20:00', value: 5900 },
  { name: '23:59', value: 6200 },
];

const StatCard = ({ label, value, trend, icon: Icon, color }: any) => (
  <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl hover:border-cyan-500/30 transition-all">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-lg bg-${color}-500/10 text-${color}-400`}>
        <Icon size={20} />
      </div>
      <div className={`flex items-center text-[10px] font-bold px-2 py-1 rounded bg-emerald-500/10 text-emerald-400`}>
        <ArrowUp size={10} className="mr-1" />
        {trend}
      </div>
    </div>
    <div className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">{label}</div>
    <div className="text-2xl font-bold text-white mono">{value}</div>
  </div>
);

export default function Dashboard() {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const refreshData = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Dashboard Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold text-white uppercase tracking-tighter">Command Center</h1>
            <span className="px-2 py-1 rounded bg-cyan-500/10 text-cyan-400 text-[10px] font-black uppercase border border-cyan-500/30 flicker">Investor Rank: ELITE TIER-3</span>
          </div>
          <p className="text-slate-500 text-sm">Welcome back, Agent_084. All synthesis nodes are operational.</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={refreshData}
            className={`p-3 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-400 transition-all ${isRefreshing ? 'animate-spin' : ''}`}
          >
            <RefreshCcw size={20} />
          </button>
          <button className="px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg font-bold flex items-center gap-2 transition-all">
            <PlusCircle size={18} />
            Quick Deposit
          </button>
        </div>
      </div>

      {/* Top Row Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard label="Total Value" value="$5,248,190.42" trend="+12.4%" icon={Wallet} color="cyan" />
        <StatCard label="Synthesized Profit" value="$2,104,800.00" trend="+28.1%" icon={TrendingUp} color="purple" />
        <StatCard label="Active Investments" value="47" trend="+3" icon={Activity} color="emerald" />
        <StatCard label="Node Health" value="99.98%" trend="Optimal" icon={Zap} color="orange" />
      </div>

      {/* Main Charts & Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-slate-900/40 border border-slate-800 rounded-2xl p-6">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-white font-bold uppercase tracking-widest text-sm">Portfolio Growth</h3>
              <p className="text-xs text-slate-500">Real-time simulation across 4 primary sectors</p>
            </div>
            <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800">
              {['1H', '24H', '7D', 'ALL'].map(t => (
                <button key={t} className={`px-3 py-1 text-[10px] font-bold rounded ${t === '24H' ? 'bg-cyan-500 text-white' : 'text-slate-500 hover:text-slate-300'}`}>{t}</button>
              ))}
            </div>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                  itemStyle={{ color: '#06b6d4' }}
                />
                <Area type="monotone" dataKey="value" stroke="#06b6d4" fillOpacity={1} fill="url(#colorVal)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sidebar Panel */}
        <div className="space-y-6">
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6">
            <h3 className="text-white font-bold uppercase tracking-widest text-xs mb-6 flex items-center gap-2">
              <ArrowDownCircle size={14} className="text-purple-400" />
              Recent Synthesis
            </h3>
            <div className="space-y-4">
              {[
                { name: 'X-Node_841', type: 'Credit', amount: '+$12,400', time: '2m ago' },
                { name: 'Neural_Swap', type: 'Credit', amount: '+$1,205', time: '14m ago' },
                { name: 'Withdrawal_Ref', type: 'Debit', amount: '-$50,000', time: '1h ago' },
                { name: 'A-Sector_Div', type: 'Credit', amount: '+$44,900', time: '3h ago' },
              ].map((tx, i) => (
                <div key={i} className="flex justify-between items-center p-3 rounded-lg bg-slate-950/50 border border-slate-800">
                  <div>
                    <div className="text-xs text-white font-bold mb-0.5">{tx.name}</div>
                    <div className="text-[10px] text-slate-500 uppercase">{tx.time}</div>
                  </div>
                  <div className={`text-sm font-bold ${tx.amount.startsWith('+') ? 'text-emerald-400' : 'text-slate-400'}`}>
                    {tx.amount}
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-3 text-xs text-slate-500 uppercase font-bold tracking-[0.2em] border border-dashed border-slate-800 hover:border-slate-700 hover:text-slate-300 transition-all rounded-lg">
              View History
            </button>
          </div>

          {/* Action Hub */}
          <div className="bg-gradient-to-br from-cyan-600 to-blue-700 rounded-2xl p-6 text-white shadow-xl shadow-cyan-950/50">
            <h3 className="font-bold text-lg mb-2">MAXIMIZE YIELD</h3>
            <p className="text-cyan-100 text-xs mb-6">Redirect your idle assets to the Gamma-Sector for 14% higher returns.</p>
            <button className="w-full py-3 bg-white text-cyan-700 font-black rounded-lg uppercase tracking-tighter text-sm hover:bg-cyan-50 transition-all flex items-center justify-center gap-2">
              <Zap size={16} />
              Boost Efficiency
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Section - Assets Grid */}
      <div className="mt-12">
        <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2 uppercase tracking-widest">
          <LayoutGrid size={18} className="text-cyan-400" />
          Allocated Asset Nodes
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { name: 'Neon-G Coin', balance: '1,402.50 NGC', value: '$84,000', icon: '💎' },
            { name: 'Synth-USD', balance: '4,102,900 SUSD', value: '$4,102,900', icon: '💵' },
            { name: 'E-Grid Node', balance: '12 Units', value: '$1,061,290', icon: '🔋' },
          ].map((asset, i) => (
            <div key={i} className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl flex items-center justify-between group hover:border-cyan-500/20 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-950 flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
                  {asset.icon}
                </div>
                <div>
                  <div className="text-sm font-bold text-white uppercase">{asset.name}</div>
                  <div className="text-xs text-slate-500">{asset.balance}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold text-cyan-400 mono">{asset.value}</div>
                <div className="text-[10px] text-emerald-500">+1.2%</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
