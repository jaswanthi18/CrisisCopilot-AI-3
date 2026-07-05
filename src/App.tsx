import React, { useState } from "react";
import { ViewState } from "./types";
import Navbar from "./components/Navbar";
import LandingPage from "./components/LandingPage";
import SOSPanel from "./components/SOSPanel";
import EmergencyMap from "./components/EmergencyMap";
import GuidesPanel from "./components/GuidesPanel";
import ProfilePanel from "./components/ProfilePanel";
import AIChatPanel from "./components/AIChatPanel";

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.LANDING);

  // Scroll to top on view changes
  const handleViewChange = (view: ViewState) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col justify-between relative font-sans selection:bg-red-600/30 selection:text-white">
      
      {/* Background Aura */}
      <div className="absolute top-0 left-0 right-0 h-[600px] bg-gradient-to-b from-red-950/15 to-transparent pointer-events-none z-0" />
      
      <div className="relative z-10 flex-1 flex flex-col justify-between">
        <div>
          {/* Header */}
          <Navbar currentView={currentView} onViewChange={handleViewChange} />

          {/* Core Content Container */}
          <main className="relative overflow-hidden z-10">
            {currentView === ViewState.LANDING && (
              <LandingPage currentView={currentView} onViewChange={handleViewChange} />
            )}
            {currentView === ViewState.SOS && (
              <SOSPanel />
            )}
            {currentView === ViewState.MAP && (
              <EmergencyMap />
            )}
            {currentView === ViewState.GUIDES && (
              <GuidesPanel />
            )}
            {currentView === ViewState.PROFILE && (
              <ProfilePanel />
            )}
            {currentView === ViewState.CHAT && (
              <AIChatPanel />
            )}
          </main>
        </div>

        {/* Footer */}
        <footer className="relative z-10 border-t border-zinc-900 py-6 bg-zinc-950/80 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] text-zinc-500">
            <p>&copy; 2026 CrisisCopilot AI Operations Mainframe. All rights reserved.</p>
            <div className="flex items-center space-x-4">
              <span>LOCAL_CACHE: SECURE</span>
              <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-emerald-500">SYSTEM_ONLINE</span>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}
