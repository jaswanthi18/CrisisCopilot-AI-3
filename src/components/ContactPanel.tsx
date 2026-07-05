import React from "react";
import { Send, CheckCircle, Brain, Mail, MapPin, Globe } from "lucide-react";

export default function ContactPanel() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [msg, setMsg] = React.useState("");
  const [success, setSuccess] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !msg.trim()) return;

    setSuccess("Message dispatched securely to FutureSelf AI core laboratories!");
    setName("");
    setEmail("");
    setMsg("");
    setTimeout(() => setSuccess(""), 4000);
  };

  return (
    <div className="pt-28 pb-16 px-4 md:px-8 max-w-7xl mx-auto space-y-12 text-left">
      
      {/* Head */}
      <div className="space-y-3">
        <h1 className="text-4xl md:text-5xl font-display font-extrabold text-white tracking-tight">
          Temporal Inquiries
        </h1>
        <p className="text-zinc-400 text-sm md:text-base max-w-2xl">
          Get in touch with our operations center regarding model parameters, API keys, or enterprise predictive licenses.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: contact details (span 4) */}
        <div className="lg:col-span-4 bg-zinc-950/40 border border-white/5 p-6 rounded-3xl space-y-6">
          <h2 className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase">
            Operations Metadata
          </h2>

          <div className="space-y-4">
            <div className="flex items-start gap-3 text-xs text-zinc-300">
              <Mail className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
              <div>
                <span className="block font-bold text-white">Direct Email</span>
                <span className="block text-zinc-400 mt-0.5">temporal-core@futureself.ai</span>
              </div>
            </div>

            <div className="flex items-start gap-3 text-xs text-zinc-300">
              <MapPin className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
              <div>
                <span className="block font-bold text-white">HQ Coordinates</span>
                <span className="block text-zinc-400 mt-0.5">Grid 47, Temporal Valley, CA</span>
              </div>
            </div>

            <div className="flex items-start gap-3 text-xs text-zinc-300">
              <Globe className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <span className="block font-bold text-white">Mainframe Network</span>
                <span className="block text-zinc-400 mt-0.5">https://ai.studio/build</span>
              </div>
            </div>
          </div>

          <div className="bg-white/5 rounded-2xl p-4 border border-white/5 text-[11px] text-zinc-400 leading-normal">
            <span className="text-indigo-400 font-bold block uppercase mb-1">
              Temporal Ingress Note
            </span>
            Our temporal engineers review standard inquiries within 12 simulation ticks. General replies are automated.
          </div>
        </div>

        {/* Right: Contact Form (span 8) */}
        <div className="lg:col-span-8 bg-zinc-950/40 border border-white/5 p-6 rounded-3xl space-y-6">
          <h2 className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase">
            Sovereign Signal Form
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase text-zinc-400 tracking-wider mb-1.5">Your Name</label>
                <input 
                  type="text" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Mercer" 
                  className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/10 text-white text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase text-zinc-400 tracking-wider mb-1.5">Secure Email</label>
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. alex@example.com" 
                  className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/10 text-white text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-zinc-400 tracking-wider mb-1.5">Inquiry Details</label>
              <textarea 
                rows={5}
                required
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                placeholder="State your question or proposal regarding our predictive modeling mechanisms..."
                className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/10 text-white text-sm focus:outline-none focus:border-indigo-500 resize-none leading-relaxed"
              ></textarea>
            </div>

            {success && (
              <p className="text-xs text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 py-2 px-3 rounded-xl">
                {success}
              </p>
            )}

            <button
              type="submit"
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl tracking-wider uppercase transition-all flex items-center gap-1.5 cursor-pointer shadow-lg shadow-indigo-600/10"
            >
              <Send className="w-3.5 h-3.5" />
              Transmit Secure Signal
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}
