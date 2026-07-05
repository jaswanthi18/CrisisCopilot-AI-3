import React, { useState, useEffect, useMemo } from "react";
import { MOCK_SERVICES } from "../data";
import { MapServiceNode } from "../types";
import { 
  MapPin, 
  Phone, 
  Activity, 
  Search, 
  Filter, 
  Navigation, 
  Compass, 
  Clock, 
  Sparkles
} from "lucide-react";

export default function EmergencyMap() {
  const [filterType, setFilterType] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedNode, setSelectedNode] = useState<MapServiceNode | null>(MOCK_SERVICES[0]);
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [isLocating, setIsLocating] = useState<boolean>(false);

  // Grab user GPS for real distance approximation
  useEffect(() => {
    setIsLocating(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          setIsLocating(false);
        },
        () => {
          // Fallback San Francisco
          setUserCoords({ lat: 37.7749, lng: -122.4194 });
          setIsLocating(false);
        }
      );
    } else {
      setUserCoords({ lat: 37.7749, lng: -122.4194 });
      setIsLocating(false);
    }
  }, []);

  // Filter & Search the list of assets
  const filteredAssets = useMemo(() => {
    return MOCK_SERVICES.filter((asset) => {
      const matchesType = filterType === "all" || asset.type === filterType;
      const matchesSearch = asset.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            asset.specialty?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesType && matchesSearch;
    });
  }, [filterType, searchQuery]);

  // Find Closest Asset logic
  const handleFindClosest = () => {
    if (MOCK_SERVICES.length === 0) return;
    const closest = MOCK_SERVICES.reduce((prev, curr) => prev.distance < curr.distance ? prev : curr);
    setSelectedNode(closest);
  };

  // Coordinates on the tactical SVG radar plot based on latitude/longitude shifts
  const getCoordinates = (lat: number, lng: number) => {
    // Relative shift from SF center
    const originLat = 37.7749;
    const originLng = -122.4194;
    
    const scale = 150; // multipliers for SVG space mapping (radius 200)
    const x = 200 + (lng - originLng) * scale * 1.5;
    const y = 200 - (lat - originLat) * scale;
    return { x, y };
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12 space-y-8 relative">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-zinc-900">
        <div className="space-y-1">
          <h1 className="text-2xl font-sans font-bold tracking-tight text-white flex items-center space-x-2">
            <Compass className="w-6 h-6 text-emerald-500 animate-spin-slow" />
            <span>Nearby Medical Assets Radar</span>
          </h1>
          <p className="text-zinc-400 text-xs">
            Tactical location-aware mapping of emergency trauma units, pediatric rooms, and 24-hour pharmacies.
          </p>
        </div>

        {/* Rapid Actions */}
        <button
          onClick={handleFindClosest}
          className="px-4 py-2.5 rounded-xl bg-red-950 text-red-400 border border-red-900 hover:bg-red-900 hover:text-white flex items-center space-x-2 text-xs font-mono font-bold tracking-wide transition-all"
        >
          <Navigation className="w-3.5 h-3.5 animate-pulse" />
          <span>ROUTE TO CLOSEST TRAUMA UNIT</span>
        </button>
      </div>

      {/* Main Workspace: Grid Map & Information Side Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Filter Search & Radar SVG Canvas Map */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Controls Bar */}
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search hospitals, specialties, clinics..."
                className="w-full bg-zinc-950 border border-zinc-850 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500 transition-colors"
              />
            </div>

            {/* Filter Category Tabs */}
            <div className="flex items-center space-x-1 p-1 rounded-xl bg-zinc-950 border border-zinc-850 overflow-x-auto">
              {[
                { id: "all", label: "All Assets" },
                { id: "hospital", label: "Hospitals" },
                { id: "trauma", label: "Trauma" },
                { id: "pharmacy", label: "Pharmacies" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilterType(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-mono tracking-wide transition-all whitespace-nowrap ${
                    filterType === tab.id 
                      ? "bg-zinc-900 text-white border border-zinc-800" 
                      : "text-zinc-500 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tactical Vector Map Box */}
          <div className="relative aspect-video rounded-3xl bg-zinc-950 border border-zinc-850 p-6 overflow-hidden flex items-center justify-center shadow-inner">
            <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent pointer-events-none" />
            
            {/* Compass HUD decoration */}
            <div className="absolute top-4 left-4 font-mono text-[9px] text-zinc-500 space-y-0.5">
              <p>RADAR INDEX: LOCAL FLIGHT_GRID</p>
              <p>GPS MATCH: {userCoords ? `${userCoords.lat.toFixed(4)}, ${userCoords.lng.toFixed(4)}` : "ACQUIRING..."}</p>
            </div>

            {/* SVG Tactical Radar Display */}
            <svg viewBox="0 0 400 400" className="w-full max-w-[400px] aspect-square relative z-10 overflow-visible">
              {/* Radar Rings */}
              <circle cx="200" cy="200" r="180" fill="none" stroke="rgba(16, 185, 129, 0.05)" strokeWidth="1" />
              <circle cx="200" cy="200" r="130" fill="none" stroke="rgba(16, 185, 129, 0.1)" strokeWidth="1" />
              <circle cx="200" cy="200" r="80" fill="none" stroke="rgba(16, 185, 129, 0.15)" strokeWidth="1" />
              <circle cx="200" cy="200" r="30" fill="none" stroke="rgba(16, 185, 129, 0.2)" strokeWidth="1" />
              
              {/* Radar Grid Lines */}
              <line x1="20" y1="200" x2="380" y2="200" stroke="rgba(16, 185, 129, 0.1)" strokeWidth="1" />
              <line x1="200" y1="20" x2="200" y2="380" stroke="rgba(16, 185, 129, 0.1)" strokeWidth="1" />
              
              {/* Radar sweeping scan */}
              <circle cx="200" cy="200" r="180" fill="url(#radar-gradient)" className="origin-center animate-radar-sweep pointer-events-none" />

              <defs>
                <radialGradient id="radar-gradient" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="transparent" />
                  <stop offset="90%" stopColor="rgba(16, 185, 129, 0.01)" />
                  <stop offset="100%" stopColor="rgba(16, 185, 129, 0.12)" />
                </radialGradient>
              </defs>

              {/* User Center Node */}
              <g transform="translate(200, 200)">
                <circle r="6" fill="#10b981" />
                <circle r="14" fill="none" stroke="#10b981" strokeWidth="1.5" className="animate-ping" />
                <text y="-12" textAnchor="middle" fill="#10b981" className="font-mono text-[8px] font-semibold">MY LOCATION</text>
              </g>

              {/* Trauma Asset Nodes */}
              {filteredAssets.map((asset) => {
                const { x, y } = getCoordinates(asset.lat, asset.lng);
                const isSelected = selectedNode?.id === asset.id;
                
                // Color mapping depending on facility type
                const nodeColor = asset.type === "hospital" || asset.type === "trauma" ? "#ef4444" : "#10b981";
                
                return (
                  <g 
                    key={asset.id} 
                    transform={`translate(${x}, ${y})`}
                    className="cursor-pointer group"
                    onClick={() => setSelectedNode(asset)}
                  >
                    <circle 
                      r={isSelected ? 7 : 5} 
                      fill={nodeColor} 
                      className="group-hover:scale-125 transition-transform"
                    />
                    {isSelected && (
                      <circle 
                        r="14" 
                        fill="none" 
                        stroke={nodeColor} 
                        strokeWidth="1.5" 
                        className="animate-ping" 
                      />
                    )}
                    <text 
                      y="-10" 
                      textAnchor="middle" 
                      fill={isSelected ? "#ffffff" : "#a1a1aa"} 
                      className={`font-mono text-[7px] pointer-events-none ${isSelected ? "font-bold text-white" : ""}`}
                    >
                      {asset.name.split(" ")[0]}
                    </text>
                  </g>
                );
              })}

              {/* Vector transit route vector path overlay */}
              {selectedNode && (
                (() => {
                  const dest = getCoordinates(selectedNode.lat, selectedNode.lng);
                  return (
                    <line 
                      x1="200" 
                      y1="200" 
                      x2={dest.x} 
                      y2={dest.y} 
                      stroke="rgba(239, 68, 68, 0.4)" 
                      strokeWidth="2" 
                      strokeDasharray="4 4" 
                    />
                  );
                })()
              )}
            </svg>

            {/* Scale Marker */}
            <div className="absolute bottom-4 right-4 bg-zinc-900/60 border border-zinc-800 px-2.5 py-1 rounded font-mono text-[8px] text-zinc-400">
              RADAR CALIBRATION RATING: 5.0 KM RANGE
            </div>
          </div>
        </div>

        {/* Right Side: Selected Asset Profile Panel */}
        <div className="lg:col-span-4 space-y-6">
          {selectedNode ? (
            <div className="p-6 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-6 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/5 to-transparent pointer-events-none" />
              
              <div className="space-y-4">
                {/* Type Tag & Status */}
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-1 rounded text-[9px] font-mono font-bold tracking-widest uppercase ${
                    selectedNode.type === "hospital" || selectedNode.type === "trauma"
                      ? "bg-red-950 text-red-400 border border-red-900/40"
                      : "bg-emerald-950 text-emerald-400 border border-emerald-900/40"
                  }`}>
                    {selectedNode.type}
                  </span>
                  
                  <div className="flex items-center space-x-1.5 font-mono text-[10px]">
                    <span className={`h-1.5 w-1.5 rounded-full ${selectedNode.isOpen ? "bg-emerald-500" : "bg-red-500"}`} />
                    <span className={selectedNode.isOpen ? "text-emerald-400" : "text-red-400"}>
                      {selectedNode.isOpen ? "24/7 OPEN" : "CLOSED"}
                    </span>
                  </div>
                </div>

                {/* Name & Specialty */}
                <div className="space-y-1">
                  <h3 className="font-sans font-bold text-lg text-white leading-tight">
                    {selectedNode.name}
                  </h3>
                  <p className="text-zinc-400 text-xs flex items-center space-x-1">
                    <Sparkles className="w-3 h-3 text-emerald-400" />
                    <span>{selectedNode.specialty}</span>
                  </p>
                </div>
              </div>

              {/* Distance, ETA Metrics */}
              <div className="grid grid-cols-2 gap-4 border-t border-b border-zinc-850 py-4 font-mono">
                <div className="space-y-0.5">
                  <p className="text-[10px] text-zinc-500 uppercase flex items-center space-x-1">
                    <Navigation className="w-3 h-3" />
                    <span>EST DISTANCE</span>
                  </p>
                  <p className="text-sm font-semibold text-white">{selectedNode.distance} miles</p>
                </div>
                <div className="space-y-0.5">
                  <p className="text-[10px] text-zinc-500 uppercase flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>EST TRAVEL TIME</span>
                  </p>
                  <p className="text-sm font-semibold text-emerald-400">{selectedNode.duration} mins transit</p>
                </div>
              </div>

              {/* Phone, Address info */}
              <div className="space-y-3.5 text-xs">
                <div className="flex items-start space-x-3 text-zinc-400">
                  <MapPin className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{selectedNode.address}</span>
                </div>
                <div className="flex items-center space-x-3 text-zinc-400">
                  <Phone className="w-4 h-4 text-zinc-500 shrink-0" />
                  <span>{selectedNode.phone}</span>
                </div>
              </div>

              {/* Phone dispatch & Guideline Action */}
              <div className="flex flex-col gap-3 pt-2">
                <a
                  href={`tel:${selectedNode.phone}`}
                  className="w-full py-2.5 rounded-xl bg-zinc-950 hover:bg-zinc-850 text-white border border-zinc-800 text-center font-mono text-xs font-semibold flex items-center justify-center space-x-2 transition-all"
                >
                  <Phone className="w-4 h-4 text-emerald-500" />
                  <span>Call Emergency Room</span>
                </a>
              </div>
            </div>
          ) : (
            <div className="p-6 rounded-3xl bg-zinc-900 border border-zinc-800 text-center space-y-4">
              <Activity className="w-12 h-12 text-zinc-600 mx-auto" />
              <p className="text-zinc-400 text-xs">No medical asset selected. Click on a radar node or filter assets to view operational coordinates.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
