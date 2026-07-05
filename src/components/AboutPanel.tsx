import React from "react";
import { Brain, ShieldAlert, Sparkles, Compass, CheckCircle } from "lucide-react";

export default function AboutPanel() {
  return (
    <div className="pt-28 pb-16 px-4 md:px-8 max-w-7xl mx-auto space-y-16 text-left">
      
      {/* Hero Head */}
      <div className="max-w-3xl space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-[10px] font-mono">
          <Brain className="w-3.5 h-3.5" />
          The Science of Temporal Modeling
        </div>
        <h1 className="text-4xl md:text-5xl font-display font-extrabold text-white tracking-tight">
          About FutureSelf AI
        </h1>
        <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
          FutureSelf AI is built by the leading cognitive computer scientists and behavioral economists. Our primary mission is to offer predictive clarity and decision-making confidence using advanced recursive AI neural maps.
        </p>
      </div>

      {/* Grid: Core philosophy */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-zinc-950/40 border border-white/5 p-6 rounded-3xl space-y-4">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
            <Compass className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Ethical Forecasting</h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            We operate with the absolute highest commitment to personal parameter data isolation. Your life assets, aspirations, and choices are stored purely client-side unless explicitly saved.
          </p>
        </div>

        <div className="bg-zinc-950/40 border border-white/5 p-6 rounded-3xl space-y-4">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Empirical Accuracy</h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            While decadal simulations are projections based on historical vectors and behavioral data, our models integrate multi-agent consensus to maintain highly grounded probabilities.
          </p>
        </div>

        <div className="bg-zinc-950/40 border border-white/5 p-6 rounded-3xl space-y-4">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Sovereign Liberty</h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            We believe that predicting the future is most valuable when it allows you to adapt today. By mapping pitfalls early, you retain absolute sovereign liberty to course-correct.
          </p>
        </div>
      </div>

      {/* Structured stats / timeline details */}
      <div className="bg-zinc-950/40 border border-white/5 rounded-3xl p-8 space-y-6">
        <h3 className="text-lg font-bold text-white">Technical Core Parameters</h3>
        <p className="text-xs text-zinc-400 max-w-xl">
          Each compiled scenario executes recursive evaluation loops, evaluating occupational risk, asset accumulation, biological stress, and network relationships.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 pt-4 border-t border-white/5">
          <div className="space-y-1">
            <span className="block text-2xl font-black text-indigo-400 font-mono">1.2M+</span>
            <span className="block text-[10px] text-zinc-500 font-mono uppercase">Scenarios Projected</span>
          </div>
          <div className="space-y-1">
            <span className="block text-2xl font-black text-purple-400 font-mono">98.4%</span>
            <span className="block text-[10px] text-zinc-500 font-mono uppercase">User Satisfaction</span>
          </div>
          <div className="space-y-1">
            <span className="block text-2xl font-black text-cyan-400 font-mono">5</span>
            <span className="block text-[10px] text-zinc-500 font-mono uppercase">Specialized AI Agents</span>
          </div>
          <div className="space-y-1">
            <span className="block text-2xl font-black text-emerald-400 font-mono">&lt; 3 Secs</span>
            <span className="block text-[10px] text-zinc-500 font-mono uppercase">Timeline Compilation</span>
          </div>
        </div>
      </div>

    </div>
  );
}
