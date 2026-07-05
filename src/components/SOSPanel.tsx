import React, { useState, useEffect, useRef } from "react";
import { EmergencyContact, MedicalProfile } from "../types";
import { 
  Radio, 
  AlertTriangle, 
  Phone, 
  MapPin, 
  ShieldAlert, 
  Volume2, 
  VolumeX, 
  X, 
  Send,
  Navigation,
  Compass
} from "lucide-react";

export default function SOSPanel() {
  const [countdown, setCountdown] = useState<number>(5);
  const [isCounting, setIsCounting] = useState<boolean>(false);
  const [isTriggered, setIsTriggered] = useState<boolean>(false);
  const [hazardType, setHazardType] = useState<string>("medical");
  const [audioEnabled, setAudioEnabled] = useState<boolean>(true);
  const [gpsData, setGpsData] = useState<{ lat: number; lng: number; accuracy?: number } | null>(null);
  const [gpsStatus, setGpsStatus] = useState<string>("Idle");
  
  const [contacts, setContacts] = useState<EmergencyContact[]>([]);
  const [medicalId, setMedicalId] = useState<MedicalProfile | null>(null);

  // Transmission logs
  const [logs, setLogs] = useState<string[]>([]);

  const audioContextRef = useRef<AudioContext | null>(null);
  const audioIntervalRef = useRef<any>(null);

  // Load contacts and medical profile from localStorage
  useEffect(() => {
    const savedContacts = localStorage.getItem("emergency_contacts");
    if (savedContacts) {
      setContacts(JSON.parse(savedContacts));
    } else {
      // Default placeholder if none
      setContacts([
        { id: "c1", name: "Sarah Connor (Spouse)", relationship: "Spouse", phone: "+1 (555) 019-8833", isPrimary: true },
        { id: "c2", name: "Dr. Peter Silberman", relationship: "Physician", phone: "+1 (555) 012-9900", isPrimary: false }
      ]);
    }

    const savedProfile = localStorage.getItem("medical_profile");
    if (savedProfile) {
      setMedicalId(JSON.parse(savedProfile));
    }
  }, []);

  // Countdown timer logic
  useEffect(() => {
    let interval: any;
    if (isCounting && countdown > 0) {
      interval = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else if (isCounting && countdown === 0) {
      setIsCounting(false);
      triggerSOSDispatch();
    }
    return () => clearInterval(interval);
  }, [isCounting, countdown]);

  // Clean up audio oscillator on unmount
  useEffect(() => {
    return () => {
      stopDistressSiren();
    };
  }, []);

  // Web Audio distress sound generator (synthesized bleeps)
  const startDistressSiren = () => {
    if (!audioEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioContextRef.current = ctx;

      let isHigh = true;
      audioIntervalRef.current = setInterval(() => {
        if (!audioContextRef.current) return;
        const osc = audioContextRef.current.createOscillator();
        const gainNode = audioContextRef.current.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(isHigh ? 950 : 650, audioContextRef.current.currentTime);
        gainNode.gain.setValueAtTime(0.15, audioContextRef.current.currentTime);

        osc.connect(gainNode);
        gainNode.connect(audioContextRef.current.destination);

        osc.start();
        osc.stop(audioContextRef.current.currentTime + 0.3); // beep duration 0.3s
        isHigh = !isHigh;
      }, 500); // repeats every 500ms
    } catch (err) {
      console.warn("Web Audio API not fully initialized:", err);
    }
  };

  const stopDistressSiren = () => {
    if (audioIntervalRef.current) {
      clearInterval(audioIntervalRef.current);
      audioIntervalRef.current = null;
    }
    if (audioContextRef.current) {
      try {
        audioContextRef.current.close();
      } catch (e) {}
      audioContextRef.current = null;
    }
  };

  // Get active GPS
  const requestGPS = () => {
    setGpsStatus("Locating...");
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setGpsData({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
            accuracy: pos.coords.accuracy
          });
          setGpsStatus("Acquired");
        },
        (err) => {
          setGpsStatus("Denied (Using Default IP Coordinates)");
          setGpsData({ lat: 37.7749, lng: -122.4194, accuracy: 50 });
        }
      );
    } else {
      setGpsStatus("Not Supported");
      setGpsData({ lat: 37.7749, lng: -122.4194 });
    }
  };

  const startCountdown = () => {
    setCountdown(5);
    setIsCounting(true);
    setIsTriggered(false);
    setLogs([]);
    requestGPS();
  };

  const cancelCountdown = () => {
    setIsCounting(false);
    setCountdown(5);
    stopDistressSiren();
    setLogs((prev) => ["🚨 Countdown aborted by operator.", ...prev]);
  };

  const triggerSOSDispatch = () => {
    setIsTriggered(true);
    startDistressSiren();
    
    // Generate simulated communication logs
    const now = new Date().toLocaleTimeString();
    const initialLogs = [
      `[${now}] 📡 EMERGENCY TRANSMITTER COLD BOOT: SUCCESS`,
      `[${now}] 📡 BROADCAST METRICS: HAZARD [${hazardType.toUpperCase()}] / STATUS [ACTIVE]`,
      `[${now}] 📡 SATELLITE DISPATCH RELAY ENGAGED...`,
    ];
    setLogs(initialLogs);

    // Staggered log additions to simulate true transmission
    setTimeout(() => {
      setLogs((prev) => [
        `[${new Date().toLocaleTimeString()}] 🛰️ CELLULAR/SAT LINK ESTABLISHED WITH COMSAT-09`,
        ...prev
      ]);
    }, 1200);

    setTimeout(() => {
      setLogs((prev) => [
        `[${new Date().toLocaleTimeString()}] 📍 COORDINATE INJECTION: Lat ${gpsData?.lat || 37.7749}, Lng ${gpsData?.lng || -122.4194} (Margin of error: ${gpsData?.accuracy || 15}m)`,
        ...prev
      ]);
    }, 2400);

    setTimeout(() => {
      setLogs((prev) => [
        `[${new Date().toLocaleTimeString()}] 📤 DISPATCH MESSAGE SENT TO PRIMARY RESPONSE TERMINAL (911)`,
        ...prev
      ]);
    }, 3600);

    setTimeout(() => {
      // Alert contacts
      const contactNames = contacts.map(c => c.name).join(", ");
      setLogs((prev) => [
        `[${new Date().toLocaleTimeString()}] 📱 EMERGENCY CONTACTS COMPILATION COMPLETED: Broadcast dispatch simulated to [${contactNames}]`,
        ...prev
      ]);
    }, 4800);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12 relative">
      <div className="p-6 md:p-8 rounded-3xl bg-zinc-900/60 border border-zinc-850 shadow-2xl relative overflow-hidden space-y-8">
        
        {/* Background glow when active */}
        <div className={`absolute inset-0 bg-red-600/5 transition-opacity duration-1000 ${isTriggered ? "opacity-100" : "opacity-0"}`} />

        {/* Hazard Header & Configuration */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-zinc-850 relative z-10">
          <div className="space-y-1.5">
            <h1 className="text-2xl font-sans font-bold tracking-tight text-white flex items-center space-x-2">
              <Radio className="w-6 h-6 text-red-500 animate-pulse" />
              <span>SOS Emergency Broadcast</span>
            </h1>
            <p className="text-zinc-400 text-xs">
              Configure your emergency type, verify medical details, and trigger satellite telemetry beacon.
            </p>
          </div>
          
          <div className="flex items-center space-x-3 text-xs font-mono">
            <button
              onClick={() => {
                const state = !audioEnabled;
                setAudioEnabled(state);
                if (!state) stopDistressSiren();
                else if (isTriggered) startDistressSiren();
              }}
              className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-white"
            >
              {audioEnabled ? <Volume2 className="w-4 h-4 text-emerald-400" /> : <VolumeX className="w-4 h-4 text-red-400" />}
            </button>
            <div className="px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-850 text-zinc-300 flex items-center space-x-2">
              <span className={`h-2 w-2 rounded-full ${gpsStatus.includes("Acquired") ? "bg-emerald-500" : "bg-amber-500 animate-pulse"}`} />
              <span>GPS: {gpsStatus}</span>
            </div>
          </div>
        </div>

        {/* Hazard Category Selectors */}
        {!isCounting && !isTriggered && (
          <div className="space-y-4 relative z-10">
            <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider">Select Emergency Category</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { id: "medical", label: "Medical Crisis", desc: "Arrest, Trauma, Stroke", color: "border-red-950 bg-red-950/20 text-red-400" },
                { id: "fire", label: "Fire / Smoke", desc: "Structure, Wildfire", color: "border-amber-950 bg-amber-950/20 text-amber-400" },
                { id: "crime", label: "Assault / Crime", desc: "Break-in, Threat", color: "border-indigo-950 bg-indigo-950/20 text-indigo-400" },
                { id: "disaster", label: "Natural Disaster", desc: "Flood, Earthquake, Gas", color: "border-teal-950 bg-teal-950/20 text-teal-400" }
              ].map((category) => (
                <button
                  key={category.id}
                  onClick={() => setHazardType(category.id)}
                  className={`p-4 rounded-2xl border text-left flex flex-col justify-between h-28 hover:scale-[1.02] transition-all cursor-pointer ${
                    hazardType === category.id 
                      ? "border-red-500 bg-red-950/50 text-white shadow-lg shadow-red-950/40" 
                      : "border-zinc-800 bg-zinc-950/40 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                  }`}
                >
                  <span className="font-sans font-bold text-sm tracking-wide">{category.label}</span>
                  <span className="text-[10px] text-zinc-500 font-mono leading-tight">{category.desc}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Active States: Countdown or Triggered Output */}
        <div className="flex flex-col items-center justify-center py-6 relative z-10">
          
          {/* Default Trigger Button */}
          {!isCounting && !isTriggered && (
            <button
              onClick={startCountdown}
              className="relative w-48 h-48 rounded-full bg-red-950/40 border-4 border-red-900 flex items-center justify-center cursor-pointer group shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <div className="absolute inset-4 rounded-full bg-red-600/10 group-hover:bg-red-600/25 transition-colors animate-pulse" />
              <div className="absolute inset-8 rounded-full bg-red-600 hover:bg-red-500 flex flex-col items-center justify-center space-y-1 shadow-lg border border-red-400/40">
                <Radio className="w-8 h-8 text-white animate-bounce" />
                <span className="font-sans font-bold text-lg tracking-wider text-white">SOS</span>
                <span className="text-[9px] font-mono tracking-widest text-red-200 uppercase">HOLD TO TEST</span>
              </div>
            </button>
          )}

          {/* Active Countdown Shield */}
          {isCounting && (
            <div className="flex flex-col items-center space-y-6 animate-pulse">
              <div className="relative w-44 h-44 rounded-full border-4 border-amber-500 bg-amber-950/20 flex flex-col items-center justify-center shadow-lg">
                <span className="text-5xl font-sans font-bold text-amber-500">{countdown}</span>
                <span className="text-[10px] font-mono tracking-widest text-zinc-400 mt-1 uppercase">SECONDS TO DISPATCH</span>
              </div>
              <button
                onClick={cancelCountdown}
                className="px-6 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white flex items-center space-x-2 hover:bg-zinc-800 text-xs font-mono"
              >
                <X className="w-4 h-4 text-red-500" />
                <span>CANCEL BROADCAST</span>
              </button>
            </div>
          )}

          {/* Fully Triggered Satellite Beacon */}
          {isTriggered && (
            <div className="flex flex-col items-center space-y-6 w-full">
              <div className="relative w-36 h-36 rounded-full border-4 border-red-500 bg-red-950/20 flex items-center justify-center shadow-2xl animate-pulse">
                <div className="absolute inset-1 rounded-full border border-red-500/30 animate-ping" />
                <ShieldAlert className="w-16 h-16 text-red-500" />
              </div>
              <div className="text-center space-y-1">
                <p className="text-xl font-sans font-bold tracking-tight text-white animate-bounce">SOS SIGNAL ACTIVE</p>
                <p className="font-mono text-[10px] text-zinc-500 tracking-wider">BEACON FREQUENCY: 406.0 MHz (SIMULATED COSPAS-SARSAT)</p>
              </div>

              {/* Action Buttons to Abort */}
              <button
                onClick={() => {
                  setIsTriggered(false);
                  stopDistressSiren();
                }}
                className="px-6 py-2.5 rounded-xl bg-red-950 text-red-400 border border-red-900 hover:bg-red-900 hover:text-white flex items-center space-x-2 text-xs font-mono font-bold tracking-wide"
              >
                <X className="w-4 h-4" />
                <span>ABORT DISPATCH BEACON</span>
              </button>
            </div>
          )}

        </div>

        {/* GPS Coordinates Details */}
        {(isCounting || isTriggered || gpsData) && (
          <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-850 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono relative z-10">
            <div className="flex items-center space-x-2">
              <Compass className="w-4 h-4 text-indigo-400" />
              <div>
                <p className="text-[10px] text-zinc-500">COORDINATE RADAR</p>
                <p className="text-white">Lat: {gpsData?.lat.toFixed(6) || "Pending"}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Navigation className="w-4 h-4 text-indigo-400" />
              <div>
                <p className="text-[10px] text-zinc-500">GRID PRECISION</p>
                <p className="text-white">Lng: {gpsData?.lng.toFixed(6) || "Pending"}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-indigo-400" />
              <div>
                <p className="text-[10px] text-zinc-500">GPS ACCURACY MARGIN</p>
                <p className="text-white">+/- {gpsData?.accuracy ? `${gpsData.accuracy.toFixed(1)} meters` : "Pending"}</p>
              </div>
            </div>
          </div>
        )}

        {/* Emergency Contacts Panel Summary */}
        {!isCounting && !isTriggered && (
          <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-850 space-y-3 relative z-10">
            <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
              <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-wider">Alerted Emergency Contacts ({contacts.length})</span>
              <span className="text-[9px] font-mono text-zinc-500 bg-zinc-900 px-2 py-0.5 rounded">AUTO-SMS READY</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {contacts.map((contact) => (
                <div 
                  key={contact.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-zinc-900/40 border border-zinc-850/60"
                >
                  <div className="space-y-0.5">
                    <p className="text-xs text-white font-medium">{contact.name}</p>
                    <p className="text-[10px] text-zinc-500 font-mono">Relation: {contact.relationship}</p>
                  </div>
                  <a 
                    href={`tel:${contact.phone}`}
                    className="p-2 rounded-lg bg-zinc-950 border border-zinc-800 text-red-400 hover:text-red-300 flex items-center space-x-1.5 text-[10px]"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{contact.phone}</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Live Broadcast Logs */}
        {logs.length > 0 && (
          <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-850 space-y-3 relative z-10 font-mono">
            <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
              <span className="text-[10px] text-red-400 uppercase font-semibold">Live Transmission Telemetry logs</span>
              <span className="animate-pulse text-[9px] text-emerald-400">CONNECTING...</span>
            </div>
            
            <div className="h-44 overflow-y-auto space-y-1.5 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent text-[10px] text-zinc-400 pr-2 leading-relaxed">
              {logs.map((log, idx) => (
                <p 
                  key={idx}
                  className={`truncate ${
                    log.includes("🚨") || log.includes("ACTIVE") || log.includes("SOS") 
                      ? "text-red-400 font-semibold" 
                      : log.includes("SUCCESS") || log.includes("ESTABLISHED")
                        ? "text-emerald-400"
                        : "text-zinc-400"
                  }`}
                >
                  {log}
                </p>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
