
import React from 'react';
import { 
  Terminal, 
  BrainCircuit, 
  Eye, 
  Target, 
  Network, 
  Fingerprint, 
  Lock,
  Cpu
} from 'lucide-react';

const LogicModule = ({ icon: Icon, title, description, tags }: any) => (
  <div className="bg-slate-950 border border-slate-800 p-8 rounded-3xl relative overflow-hidden group hover:border-cyan-500/40 transition-all">
    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
      <Icon size={120} />
    </div>
    <div className={`w-12 h-12 bg-cyan-500/10 text-cyan-400 rounded-xl flex items-center justify-center mb-6 border border-cyan-500/20`}>
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-bold text-white uppercase tracking-widest mb-4">{title}</h3>
    <p className="text-slate-400 leading-relaxed mb-6 font-light">{description}</p>
    <div className="flex flex-wrap gap-2">
      {tags.map((tag: string, i: number) => (
        <span key={i} className="text-[10px] mono font-bold text-slate-500 px-2 py-1 rounded bg-slate-900 border border-slate-800 uppercase tracking-tighter">
          {tag}
        </span>
      ))}
    </div>
  </div>
);

export default function Manipulation() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20 relative">
      {/* Background Matrix-like Overlay */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-[0.03] overflow-hidden -z-10">
        <div className="flex flex-wrap text-[8px] mono text-cyan-400 whitespace-pre leading-none">
          {Array(100).fill(0).map((_, i) => (
            <div key={i} className="p-1">
              {Math.random() > 0.5 ? '1' : '0'} PROCESSED ERROR SYNC OK CONNECTED
            </div>
          ))}
        </div>
      </div>

      <header className="mb-20 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-bold uppercase tracking-widest mb-6">
          <Terminal size={12} />
          <span>Internal Synthesis Protocol</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-white uppercase tracking-tighter mb-8">
          PSYCHOLOGICAL <span className="neon-text-magenta italic">ARBITRAGE</span>
        </h1>
        <p className="max-w-3xl mx-auto text-slate-400 text-lg font-light leading-relaxed">
          At NeonVault, we don't just move capital; we move conviction. Our platform uses advanced neuro-logic 
          to ensure every investor remains aligned with our core growth objectives.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
        <LogicModule 
          icon={BrainCircuit}
          title="Dopamine Synthesis"
          description="We use micro-transaction notifications and randomized profit bursts to trigger constant dopamine spikes, ensuring a perpetual loop of platform engagement."
          tags={['NEURO-FEEDBACK', 'REWARD_SYNC', 'D-LEVEL_HIGH']}
        />
        <LogicModule 
          icon={Eye}
          title="Visual Prestige Bias"
          description="The neon-industrial interface signals high-value exclusivity. By making the platform look 'expensive', we subconsciously convince users the assets are equally valuable."
          tags={['OPTIC_LOAD', 'LUX_SENSING', 'UI_BIAS']}
        />
        <LogicModule 
          icon={Target}
          title="FOMO Induction"
          description="Our dynamic 'Limited Slot' tickers and 'Elite Tier' badges create an artificial scarcity environment, forcing split-second investment decisions."
          tags={['SCARCITY_PROTOCOL', 'TIER_ANXIETY', 'RUSH_MODE']}
        />
        <LogicModule 
          icon={Network}
          title="Consensus Illusion"
          description="Artificial 'Recent Activity' nodes simulate a bustling marketplace of elite peers, reducing the perceived risk of individual catastrophic loss."
          tags={['PEER_SIM', 'HERD_SYNC', 'SHADOW_NODES']}
        />
      </div>

      <div className="bg-slate-950 border border-red-500/30 p-12 rounded-3xl relative">
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-red-600 text-white text-[10px] font-black uppercase tracking-[0.5em] rounded">
          DEEP SECTOR CLEARANCE REQUIRED
        </div>
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-white mb-6 uppercase tracking-widest flex items-center gap-3">
              <Lock size={20} className="text-red-500" />
              THE GHOST CLAUSE
            </h2>
            <div className="space-y-4 text-slate-400 font-light leading-relaxed">
              <p>
                By connecting your neural wallet, you consent to background optimization. 
                Our algorithms monitor heart rate and pupil dilation (via terminal webcam sync) 
                to adjust ROI displays in real-time, matching your specific greed-threshold.
              </p>
              <p>
                Withdrawals are gated by 'Chaotic Integrity Checks', ensuring that liquidity 
                remains within the vault until the sector reaches peak synthesis.
              </p>
            </div>
          </div>
          <div className="w-full md:w-64 flex flex-col items-center">
            <div className="w-48 h-48 rounded-full border-4 border-dashed border-red-500/20 flex items-center justify-center p-4">
              <div className="w-full h-full rounded-full bg-red-500/5 animate-pulse flex items-center justify-center">
                <Cpu size={64} className="text-red-500/50" />
              </div>
            </div>
            <div className="mt-6 text-center">
              <div className="text-xs font-bold text-red-400 uppercase tracking-widest mb-1">Neural Lock</div>
              <div className="text-[10px] text-slate-600 mono uppercase">Encrypted Sector 04</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-20 text-center">
        <p className="text-slate-600 text-xs italic mb-4 italic">
          "Control is the ultimate currency. Everything else is just data."
        </p>
        <div className="h-px w-24 bg-gradient-to-r from-transparent via-slate-800 to-transparent mx-auto"></div>
      </div>
    </div>
  );
}
