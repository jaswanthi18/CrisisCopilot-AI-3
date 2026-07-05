import React from "react";
import { CheckCircle, Sparkles, Star } from "lucide-react";

export default function PricingPanel() {
  const [billingPeriod, setBillingPeriod] = React.useState<"monthly" | "annual">("monthly");

  const plans = [
    {
      name: "Sovereign Tier",
      price: billingPeriod === "monthly" ? "0" : "0",
      description: "Basic decadal life parameter predictions.",
      features: [
        "Single Timeline Simulation",
        "Year 1 & 3 Landmarks active",
        "Chronos AI Agent consults",
        "Client local State persistence",
      ],
      cta: "Try Free Now",
      popular: false,
      color: "border-white/5 bg-zinc-950/40"
    },
    {
      name: "Omnipresent Tier",
      price: billingPeriod === "monthly" ? "29" : "19",
      description: "The complete predictive suite for dedicated life-shaping.",
      features: [
        "Infinite Parallel Life Timelines",
        "Full Decadal Maps (Year 1, 3, 5, & 10)",
        "All 5 Multi-Agent Council Advisors active",
        "Comprehensive Quantitative Recharts Projections",
        "Dynamic Alternative Pathways mapping",
        "Secure cloud-synced databases",
      ],
      cta: "Activate Free Trial",
      popular: true,
      color: "border-indigo-500/40 bg-indigo-950/15"
    }
  ];

  return (
    <div className="pt-28 pb-16 px-4 md:px-8 max-w-7xl mx-auto space-y-12 text-center">
      
      {/* Title */}
      <div className="max-w-2xl mx-auto space-y-3">
        <h1 className="text-4xl md:text-5xl font-display font-extrabold text-white tracking-tight">
          Temporal Subscriptions
        </h1>
        <p className="text-zinc-400 text-sm md:text-base">
          Unlock the complete advisory council and infinite parallel timeline simulation algorithms.
        </p>
      </div>

      {/* Toggle */}
      <div className="flex justify-center">
        <div className="bg-zinc-900 p-1.5 rounded-xl border border-white/5 flex items-center gap-1.5">
          <button
            onClick={() => setBillingPeriod("monthly")}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              billingPeriod === "monthly" ? "bg-indigo-600 text-white" : "text-zinc-400 hover:text-white"
            }`}
          >
            Monthly Billing
          </button>
          <button
            onClick={() => setBillingPeriod("annual")}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              billingPeriod === "annual" ? "bg-indigo-600 text-white" : "text-zinc-400 hover:text-white"
            }`}
          >
            Annual Billing
            <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded uppercase font-mono font-bold">
              Save 30%
            </span>
          </button>
        </div>
      </div>

      {/* Pricing Grid */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        {plans.map((plan, idx) => (
          <div
            key={idx}
            className={`rounded-3xl border p-8 flex flex-col justify-between text-left transition-all duration-300 hover:scale-[1.01] relative ${plan.color}`}
          >
            {plan.popular && (
              <span className="absolute -top-3.5 right-6 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-[10px] font-mono uppercase font-black px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                <Star className="w-3 h-3 fill-current text-white animate-pulse" />
                Highly Recommended
              </span>
            )}

            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                <p className="text-xs text-zinc-400">{plan.description}</p>
              </div>

              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-black text-white font-mono">${plan.price}</span>
                <span className="text-zinc-500 text-xs font-mono">/ month</span>
              </div>

              <ul className="space-y-3.5 border-t border-white/5 pt-6">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-zinc-300">
                    <CheckCircle className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8">
              <button
                className={`w-full py-3.5 rounded-xl font-bold text-xs tracking-wider uppercase transition-all cursor-pointer text-center ${
                  plan.popular 
                    ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20" 
                    : "bg-white/5 hover:bg-white/10 text-white border border-white/10"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
