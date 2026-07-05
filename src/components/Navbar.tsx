import React from "react";
import { ViewState } from "../types";
import { 
  ShieldAlert, 
  MapPin, 
  BookOpen, 
  UserCheck, 
  MessageSquare, 
  Activity, 
  Radio
} from "lucide-react";

interface NavbarProps {
  currentView: ViewState;
  onViewChange: (view: ViewState) => void;
}

export default function Navbar({ currentView, onViewChange }: NavbarProps) {
  const navItems = [
    { view: ViewState.LANDING, label: "Home", icon: Activity },
    { view: ViewState.SOS, label: "SOS Alert", icon: Radio, highlight: true },
    { view: ViewState.MAP, label: "Medical Map", icon: MapPin },
    { view: ViewState.GUIDES, label: "Triage Guides", icon: BookOpen },
    { view: ViewState.PROFILE, label: "Medical ID", icon: UserCheck },
    { view: ViewState.CHAT, label: "AI Copilot", icon: MessageSquare },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-zinc-950/90 border-b border-zinc-850 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between py-3 md:h-16 md:py-0 gap-3 md:gap-0">
          
          {/* Logo & Brand Identity */}
          <div className="flex items-center justify-between md:justify-start">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onViewChange(ViewState.LANDING)}>
              <div className="relative flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-xl bg-red-950 border border-red-500/30 overflow-hidden group">
                <div className="absolute inset-0 bg-red-600/10 animate-pulse" />
                <ShieldAlert className="w-5 h-5 text-red-500 group-hover:scale-110 transition-transform duration-200" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-sans font-bold text-base md:text-lg tracking-tight text-white">CrisisCopilot</span>
                  <span className="px-1.5 py-0.5 rounded text-[8px] md:text-[9px] font-mono font-bold bg-red-950 text-red-400 border border-red-800/30">AI</span>
                </div>
                <p className="text-[9px] md:text-[10px] text-zinc-500 font-mono tracking-wider uppercase">Emergency Operations</p>
              </div>
            </div>

            {/* Small status on mobile next to brand */}
            <div className="md:hidden flex items-center space-x-2 font-mono text-[9px]">
              <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-emerald-500 font-bold uppercase">Ready</span>
            </div>
          </div>

          {/* Navigation Items (Visible directly and horizontally scrollable on mobile) */}
          <div className="flex items-center space-x-1.5 overflow-x-auto scrollbar-none pb-1 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0 scroll-smooth">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.view;
              return (
                <button
                  key={item.view}
                  onClick={() => onViewChange(item.view)}
                  className={`flex items-center space-x-2 px-3 py-1.5 md:px-3.5 md:py-2 rounded-xl text-xs font-medium tracking-wide transition-all duration-200 shrink-0 ${
                    item.highlight 
                      ? isActive
                        ? "bg-red-600 text-white shadow-lg shadow-red-900/30 border border-red-500"
                        : "bg-red-950/40 text-red-400 hover:bg-red-900/40 border border-red-900/30 hover:border-red-500/40"
                      : isActive 
                        ? "bg-zinc-900 text-white border border-zinc-800" 
                        : "text-zinc-400 hover:text-white hover:bg-zinc-900/40 border border-transparent"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 md:w-4 md:h-4 ${isActive ? "text-white" : item.highlight ? "text-red-400" : "text-zinc-400"}`} />
                  <span>{item.label}</span>
                  {item.highlight && !isActive && (
                    <span className="flex h-1.5 w-1.5 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-500"></span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* System Status Tracker (Desktop only) */}
          <div className="hidden lg:flex items-center space-x-4 border-l border-zinc-850 pl-4 font-mono text-[10px]">
            <div className="flex items-center space-x-2">
              <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span className="text-zinc-500">OPS STATUS:</span>
              <span className="text-emerald-400 font-bold">READY</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="flex h-1.5 w-1.5 rounded-full bg-indigo-400 animate-ping" />
              <span className="text-zinc-500">SAT GPS:</span>
              <span className="text-indigo-400 font-bold">ACTIVE</span>
            </div>
          </div>

        </div>
      </div>
    </nav>
  );
}
