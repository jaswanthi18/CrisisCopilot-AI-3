import React, { useEffect, useState } from "react";
import { ViewState } from "../types";
import { 
  ShieldAlert, 
  MapPin, 
  BookOpen, 
  UserCheck, 
  MessageSquare, 
  Activity, 
  PhoneCall, 
  AlertTriangle,
  ArrowRight,
  Radio,
  Lock,
  Compass
} from "lucide-react";

interface LandingPageProps {
  currentView: ViewState;
  onViewChange: (view: ViewState) => void;
}

export default function LandingPage({ onViewChange }: LandingPageProps) {
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [locationName, setLocationName] = useState<string>("San Francisco, California");

  // Fetch real coordinates if browser permission granted
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          setLocationName(`Latitude: ${pos.coords.latitude.toFixed(4)}, Longitude: ${pos.coords.longitude.toFixed(4)}`);
        },
        () => {
          // Standard placeholder
          setCoords({ lat: 37.7749, lng: -122.4194 });
        }
      );
    }
  }, []);

  const coreModules = [
    {
      view: ViewState.SOS,
      title: "Automated SOS Alert",
      desc: "Instant safety broadcast with high-contrast countdown, customized siren alert, and localized coordinate dispatch.",
      color: "from-red-600/20 to-rose-600/5 hover:border-red-500/50",
      accent: "text-red-500",
      icon: Radio,
      badge: "CRITICAL"
    },
    {
      view: ViewState.CHAT,
      title: "AI Decision Copilot",
      desc: "Real-time, intelligent triage guidance powered by Gemini 3.5 Flash. Generates fast CPR, bleeding, and safety protocol checklists.",
      color: "from-indigo-600/20 to-purple-600/5 hover:border-indigo-500/50",
      accent: "text-indigo-400",
      icon: MessageSquare,
      badge: "AI-POWERED"
    },
    {
      view: ViewState.MAP,
      title: "Nearby Medical Mapping",
      desc: "Explore nearby trauma centers, pharmacies, and pediatric clinics. Auto-calculate closest medical routes via radar-grids.",
      color: "from-emerald-600/20 to-teal-600/5 hover:border-emerald-500/50",
      accent: "text-emerald-400",
      icon: MapPin,
      badge: "LOCATION-AWARE"
    },
    {
      view: ViewState.GUIDES,
      title: "Offline Triage Guides",
      desc: "Step-by-step interactive instructions for cardiac arrest, severe bleeding, choking, and thermal burns with audio support.",
      color: "from-amber-600/20 to-yellow-600/5 hover:border-amber-500/50",
      accent: "text-amber-400",
      icon: BookOpen,
      badge: "INTERACTIVE"
    }
  ];

  const emergencyContacts = [
    { label: "Emergency Response (Police/Fire/Medical)", number: "911", desc: "US & Canada primary emergency number" },
    { label: "Poison Control National Hotline", number: "1-800-222-1222", desc: "24/7 toxic exposure first aid" },
    { label: "Suicide & Crisis Lifeline", number: "988", desc: "Free, confidential emotional support" },
    { label: "Emergency Services (Europe / International)", number: "112", desc: "European Union general emergency" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 relative overflow-hidden">
      
      {/* Background Orbits Decors */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 rounded-full bg-red-600/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-20 w-96 h-96 rounded-full bg-indigo-600/5 blur-3xl pointer-events-none" />

      {/* Hero Banner Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-zinc-900 pb-12">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-red-950/40 border border-red-800/30 text-xs font-mono font-medium text-red-400">
            <AlertTriangle className="w-3.5 h-3.5 text-red-500 animate-pulse" />
            <span>AI-POWERED EMERGENCY DECISION ASSISTANT</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-sans font-bold tracking-tight text-white leading-tight">
            Triage & Dispatch <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-amber-400 to-indigo-400">
              When Seconds Count
            </span>
          </h1>
          
          <p className="text-zinc-400 text-sm md:text-base max-w-2xl leading-relaxed">
            CrisisCopilot AI provides immediate, offline-ready emergency decision workflows, automated emergency SOS dispatch, nearby trauma radar, and secure local Medical ID storage designed for first responders.
          </p>

          {/* Quick Stats Ticker */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-2">
            <div className="p-3 rounded-xl bg-zinc-900/50 border border-zinc-850/60 font-mono">
              <p className="text-[10px] text-zinc-500 uppercase">Current Safe Zone</p>
              <div className="flex items-center space-x-1.5 mt-1">
                <Compass className="w-4 h-4 text-emerald-500 animate-spin-slow" />
                <span className="text-xs text-white truncate font-medium max-w-[120px]">{locationName}</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-zinc-900/50 border border-zinc-850/60 font-mono">
              <p className="text-[10px] text-zinc-500 uppercase">Loaded Triage Guides</p>
              <p className="text-sm font-semibold text-white mt-1">8 Procedures</p>
            </div>
            <div className="col-span-2 sm:col-span-1 p-3 rounded-xl bg-zinc-900/50 border border-zinc-850/60 font-mono">
              <p className="text-[10px] text-zinc-500 uppercase">Medical ID Security</p>
              <div className="flex items-center space-x-1.5 mt-1 text-emerald-400">
                <Lock className="w-3.5 h-3.5" />
                <span className="text-xs font-semibold">AES-256 Local</span>
              </div>
            </div>
          </div>

          {/* Core Action Callouts */}
          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => onViewChange(ViewState.SOS)}
              className="px-6 py-3 rounded-xl font-medium text-sm tracking-wide bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-950/50 hover:shadow-red-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center space-x-2"
            >
              <Radio className="w-4.5 h-4.5 animate-pulse text-white" />
              <span>Trigger SOS Transmitter</span>
            </button>
            <button
              onClick={() => onViewChange(ViewState.CHAT)}
              className="px-6 py-3 rounded-xl font-medium text-sm tracking-wide bg-zinc-900 hover:bg-zinc-850 text-white border border-zinc-800 hover:border-zinc-700 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center space-x-2"
            >
              <MessageSquare className="w-4.5 h-4.5 text-indigo-400" />
              <span>Launch AI Copilot</span>
            </button>
          </div>
        </div>

        {/* Tactical Simulated Visual Feed */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-[340px] aspect-square rounded-3xl bg-zinc-900/80 border border-zinc-800 p-6 flex flex-col justify-between overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-tr from-red-600/5 via-transparent to-indigo-600/5" />
            
            {/* Medical ID card preview overlay */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="h-2 w-2 rounded-full bg-red-500 animate-ping" />
                <span className="font-mono text-[9px] text-zinc-500">REALTIME RADAR FEED</span>
              </div>
              <span className="font-mono text-[9px] px-2 py-0.5 rounded bg-zinc-850 border border-zinc-800 text-zinc-400">SECURE LINK</span>
            </div>

            {/* Radar circle with sweeping wave */}
            <div className="relative flex items-center justify-center my-6">
              <div className="absolute w-44 h-44 rounded-full border border-red-500/10 animate-pulse" />
              <div className="absolute w-32 h-32 rounded-full border border-red-500/20" />
              <div className="absolute w-20 h-20 rounded-full border border-red-500/30" />
              <div className="absolute w-8 h-8 rounded-full bg-red-600/10 border border-red-500/40 flex items-center justify-center">
                <Activity className="w-4 h-4 text-red-500 animate-bounce" />
              </div>
              {/* Radar sweep */}
              <div className="absolute w-24 h-24 origin-bottom-right bottom-1/2 right-1/2 border-r border-t border-red-500/20 rounded-tl-full bg-gradient-to-tr from-transparent to-red-500/10 animate-radar-sweep" />
              
              {/* Radar dots */}
              <span className="absolute top-10 right-16 h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="absolute top-10 right-16 h-2 w-2 rounded-full bg-emerald-500" />
              <span className="absolute bottom-12 left-10 h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
            </div>

            <div className="relative z-10 text-center space-y-2">
              <p className="font-mono text-[10px] text-zinc-500">AUTONOMOUS SATELLITE DISPATCH</p>
              <p className="text-xs text-zinc-300">Searching coordinates for closest trauma assets...</p>
              <button 
                onClick={() => onViewChange(ViewState.MAP)} 
                className="mt-1 text-[11px] font-mono text-red-400 hover:text-red-300 inline-flex items-center space-x-1"
              >
                <span>View Emergency Map</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Core Action Modules Grid */}
      <div className="py-12 border-b border-zinc-900">
        <h2 className="font-sans font-bold text-xl text-white mb-8">CrisisCopilot Emergency Suite</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {coreModules.map((module) => {
            const Icon = module.icon;
            return (
              <div
                key={module.view}
                onClick={() => onViewChange(module.view)}
                className={`group cursor-pointer p-6 rounded-2xl bg-gradient-to-b bg-zinc-900/40 border border-zinc-850 hover:bg-zinc-900/80 transition-all duration-300 flex flex-col justify-between space-y-6 shadow-md hover:shadow-xl ${module.color}`}
              >
                <div className="flex items-start justify-between">
                  <div className={`p-3 rounded-xl bg-zinc-950 border border-zinc-800 ${module.accent}`}>
                    <Icon className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <span className="text-[10px] font-mono font-bold tracking-widest text-zinc-500 border border-zinc-800 px-2.5 py-1 rounded">
                    {module.badge}
                  </span>
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-sans font-bold text-base text-white group-hover:text-red-400 transition-colors duration-200">
                    {module.title}
                  </h3>
                  <p className="text-zinc-400 text-xs leading-relaxed">
                    {module.desc}
                  </p>
                </div>

                <div className="flex items-center space-x-1 text-xs font-mono font-medium text-zinc-300 group-hover:text-white pt-2">
                  <span>Open Operational Panel</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Emergency Hotline Contact Card & Info */}
      <div className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Global Hotline Quick Lookup */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center space-x-2.5 text-zinc-300">
            <PhoneCall className="w-5 h-5 text-red-500" />
            <h2 className="font-sans font-bold text-lg text-white">Emergency Hotline Directory</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {emergencyContacts.map((contact, idx) => (
              <div 
                key={idx}
                className="p-4 rounded-xl bg-zinc-900/30 border border-zinc-850 flex justify-between items-start space-x-3 hover:bg-zinc-900/60 transition-colors"
              >
                <div className="space-y-1">
                  <p className="text-xs text-zinc-400 font-medium">{contact.label}</p>
                  <p className="text-[10px] text-zinc-500 font-mono leading-tight">{contact.desc}</p>
                </div>
                <a 
                  href={`tel:${contact.number}`}
                  className="font-mono font-bold text-sm text-red-400 hover:text-red-300 bg-red-950/30 px-3 py-1.5 rounded-lg border border-red-900/30 whitespace-nowrap"
                >
                  {contact.number}
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* First Responder Note / Disclaimer */}
        <div className="lg:col-span-5 p-5 rounded-2xl bg-zinc-900/20 border border-zinc-850 space-y-4 font-sans text-xs text-zinc-400 leading-relaxed">
          <div className="flex items-center space-x-2 text-white font-semibold">
            <UserCheck className="w-4 h-4 text-emerald-400" />
            <span>Secure Medical ID Storage</span>
          </div>
          <p>
            You can configure your personal Medical ID, blood type, and emergency contact details under the <span className="text-emerald-400 font-medium">Medical ID</span> section. This data is kept strictly inside your local browser storage using AES-256 standard equivalent isolation and will never leave your device.
          </p>
          <div className="pt-2 border-t border-zinc-900 flex items-center justify-between">
            <span className="font-mono text-[9px] text-zinc-500">SECURITY PROTOCOL: LOCAL ONLY</span>
            <button 
              onClick={() => onViewChange(ViewState.PROFILE)}
              className="text-emerald-400 font-mono font-semibold text-[10px] hover:underline"
            >
              Configure Now &rarr;
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
