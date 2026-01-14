
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowUpRight, 
  TrendingUp, 
  Clock, 
  UserCheck, 
  Zap, 
  Globe, 
  ShieldCheck,
  CreditCard
} from 'lucide-react';

const ROICard = ({ title, roi, period, color }: { title: string, roi: string, period: string, color: string }) => (
  <div className={`relative p-6 rounded-2xl bg-slate-900/50 border border-${color}-500/20 backdrop-blur-xl group hover:border-${color}-500/50 transition-all cursor-pointer hover:-translate-y-2 overflow-hidden`}>
    <div className={`absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-30 transition-opacity`}>
      <Zap size={48} className={`text-${color}-400`} />
    </div>
    <h3 className="text-slate-400 text-xs uppercase tracking-widest mb-1 font-bold">{title}</h3>
    <div className={`text-3xl font-bold text-${color}-400 mb-2 neon-text-${color}`}>+{roi}%</div>
    <div className="flex items-center text-slate-500 text-xs gap-1">
      <Clock size={12} />
      <span>{period}</span>
    </div>
    <div className="mt-4 pt-4 border-t border-slate-800 flex justify-between items-center">
      <span className="text-[10px] text-slate-600 uppercase">Available Now</span>
      <ArrowUpRight size={14} className={`text-${color}-500`} />
    </div>
  </div>
);

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({ h: 12, m: 45, s: 30 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.s > 0) return { ...prev, s: prev.s - 1 };
        if (prev.m > 0) return { ...prev, m: prev.m - 1, s: 59 };
        if (prev.h > 0) return { ...prev, h: prev.h - 1, m: 59, s: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex gap-4">
      {[
        { val: timeLeft.h, label: 'HRS' },
        { val: timeLeft.m, label: 'MIN' },
        { val: timeLeft.s, label: 'SEC' }
      ].map((item, i) => (
        <div key={i} className="flex flex-col items-center">
          <div className="w-16 h-20 bg-slate-900 border border-red-500/30 rounded flex items-center justify-center text-3xl font-bold mono text-red-500 neon-text-red">
            {item.val.toString().padStart(2, '0')}
          </div>
          <span className="text-[10px] mt-2 text-slate-500 font-bold tracking-widest">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

const Testimonial = ({ name, role, text }: { name: string, role: string, text: string }) => (
  <div className="p-6 rounded-xl bg-slate-900/30 border border-slate-800/50 italic">
    <p className="text-slate-300 mb-4 font-light">"{text}"</p>
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600"></div>
      <div>
        <div className="text-sm font-bold text-white uppercase tracking-tight">{name}</div>
        <div className="text-[10px] text-cyan-500 uppercase">{role}</div>
      </div>
    </div>
  </div>
);

export default function Home() {
  return (
    <div className="relative">
      {/* Background FX */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[20%] right-[-10%] w-[50%] h-[50%] bg-purple-600/10 blur-[120px] rounded-full"></div>
      </div>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-8 flicker">
          <Globe size={12} />
          <span>Global Network Operational</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tighter mb-6 leading-tight">
          WHERE <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 underline decoration-cyan-500/30 decoration-8 underline-offset-8">CAPITAL</span> <br /> 
          MEETS <span className="neon-text-cyan italic">CHAOS</span>.
        </h1>
        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light">
          Unlock exclusive high-yield synthetic assets powered by the Neon-Genesis Engine. Elite investment for a world that never sleeps.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link to="/dashboard" className="w-full sm:w-auto px-8 py-4 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg transition-all shadow-lg shadow-cyan-900/40 flex items-center justify-center gap-2 uppercase tracking-widest">
            <Zap size={18} />
            Enter the Vault
          </Link>
          <Link to="/manipulation" className="w-full sm:w-auto px-8 py-4 bg-slate-800/50 hover:bg-slate-800 text-slate-300 font-bold rounded-lg transition-all border border-slate-700 flex items-center justify-center gap-2 uppercase tracking-widest">
            <ShieldCheck size={18} />
            View Protocols
          </Link>
        </div>

        {/* ROI Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          <ROICard title="Flash Liquidity" roi="340" period="Last 24 Hours" color="cyan" />
          <ROICard title="Neural Arbitrage" roi="1,120" period="Last 7 Days" color="purple" />
          <ROICard title="Shadow Mining" roi="8,500" period="30 Day Synthesis" color="emerald" />
        </div>
      </section>

      {/* Exclusivity / Countdown Section */}
      <section className="py-20 bg-slate-950/50 border-y border-slate-900">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-white mb-6 uppercase tracking-widest">
              Limited <span className="text-red-500">Tier-0</span> Access
            </h2>
            <p className="text-slate-400 mb-8 max-w-lg leading-relaxed">
              We only accept 50 new elite investors per cycle. Tier-0 access provides zero-lag withdrawals, 
              unfiltered market insights, and priority node allocation.
            </p>
            <div className="flex items-center gap-6 mb-8">
              <div className="flex-1">
                <div className="flex justify-between text-[10px] text-slate-500 uppercase mb-2 font-bold tracking-widest">
                  <span>Slot Capacity</span>
                  <span className="text-red-400">42 / 50 Filled</span>
                </div>
                <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <div className="h-full bg-gradient-to-r from-red-600 to-orange-500 w-[84%] relative">
                    <div className="absolute top-0 right-0 w-2 h-full bg-white shadow-[0_0_10px_white]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-center lg:items-end">
            <div className="text-slate-500 uppercase text-xs font-bold mb-4 tracking-[0.3em]">Next Cycle Reset In</div>
            <CountdownTimer />
            <button className="mt-8 px-10 py-4 border border-red-500/50 text-red-500 hover:bg-red-500 hover:text-white transition-all rounded-lg font-bold uppercase tracking-widest text-sm flex items-center gap-2">
              <Lock size={16} />
              Reserve Your Slot
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-xs font-bold text-cyan-500 uppercase tracking-[0.5em] mb-4">Elite Endorsements</h2>
          <h3 className="text-3xl text-white font-bold">Trusted by Sector Overlords</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Testimonial 
            name="Vance Thorne" 
            role="Megacorp VP" 
            text="The liquidity provided by NeonVault is unprecedented. I liquidated a small moon's worth of assets in seconds." 
          />
          <Testimonial 
            name="SARA-001" 
            role="Sentient AI Asset Manager" 
            text="Optimization levels are 14.3% higher than competing nodes. My algorithms prioritize NeonVault protocols." 
          />
          <Testimonial 
            name="The Broker" 
            role="Undercity Shadow King" 
            text="You want money? Use the Vault. You want security? Stay away. This is for those who live on the edge." 
          />
        </div>
      </section>

      {/* Dynamic CTA */}
      <section className="py-24 bg-gradient-to-b from-transparent to-cyan-900/10">
        <div className="max-w-3xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold text-white mb-6">RECLAIM YOUR FUTURE</h2>
          <p className="text-slate-400 mb-10 italic">"The only risk is not participating in the evolution of capital."</p>
          <div className="flex flex-wrap justify-center gap-6">
            <button className="flex items-center gap-2 px-8 py-4 bg-white text-slate-950 rounded font-black uppercase tracking-tighter hover:scale-105 transition-transform">
              <CreditCard size={20} />
              Deposit Assets
            </button>
            <button className="flex items-center gap-2 px-8 py-4 border border-white text-white rounded font-black uppercase tracking-tighter hover:bg-white hover:text-slate-950 transition-all">
              Withdraw Profits
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
