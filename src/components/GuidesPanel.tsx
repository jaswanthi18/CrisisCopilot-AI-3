import React, { useState } from "react";
import { EMERGENCY_GUIDES } from "../data";
import { EmergencyGuide } from "../types";
import { 
  Heart, 
  ShieldAlert, 
  Flame, 
  Search, 
  Volume2, 
  VolumeX, 
  CheckCircle, 
  ChevronRight, 
  ChevronLeft, 
  BookOpen,
  Printer
} from "lucide-react";

export default function GuidesPanel() {
  const [selectedGuideId, setSelectedGuideId] = useState<string>("cpr");
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  // Filter guides
  const filteredGuides = EMERGENCY_GUIDES.filter((guide) => 
    guide.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    guide.shortDescription.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedGuide = EMERGENCY_GUIDES.find((g) => g.id === selectedGuideId) || EMERGENCY_GUIDES[0];
  const activeStep = selectedGuide.steps[activeStepIdx];

  // Speech synthesis read-aloud function
  const speakActiveStep = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      
      if (isSpeaking) {
        setIsSpeaking(false);
        return;
      }

      const textToSpeak = `Step ${activeStepIdx + 1}: ${activeStep.title}. ${activeStep.description}. Action plan: ${activeStep.instruction}`;
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      
      utterance.onend = () => {
        setIsSpeaking(false);
      };
      
      utterance.onerror = () => {
        setIsSpeaking(false);
      };

      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    } else {
      alert("Voice guide is not supported in this browser version.");
    }
  };

  const handleStepComplete = (idx: number) => {
    if (completedSteps.includes(idx)) {
      setCompletedSteps(completedSteps.filter((item) => item !== idx));
    } else {
      setCompletedSteps([...completedSteps, idx]);
    }
  };

  const handleNextStep = () => {
    if (activeStepIdx < selectedGuide.steps.length - 1) {
      setActiveStepIdx(activeStepIdx + 1);
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
      }
    }
  };

  const handlePrevStep = () => {
    if (activeStepIdx > 0) {
      setActiveStepIdx(activeStepIdx - 1);
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
      }
    }
  };

  const handleGuideSelect = (id: string) => {
    setSelectedGuideId(id);
    setActiveStepIdx(0);
    setCompletedSteps([]);
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12 space-y-8 relative">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-zinc-900">
        <div className="space-y-1">
          <h1 className="text-2xl font-sans font-bold tracking-tight text-white flex items-center space-x-2">
            <BookOpen className="w-6 h-6 text-amber-500" />
            <span>Interactive Emergency Triage Guides</span>
          </h1>
          <p className="text-zinc-400 text-xs">
            Step-by-step critical emergency procedures with hands-free audio assistant and progress checkpoints.
          </p>
        </div>

        {/* Diagnostic Audio Assist Banner */}
        <div className="flex items-center space-x-2.5 px-3 py-1.5 rounded-xl bg-zinc-950 border border-zinc-850 font-mono text-[10px] text-zinc-400">
          <Volume2 className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span>HANDS-FREE AUDIO GUIDE SYSTEM READY</span>
        </div>
      </div>

      {/* Main Panel Content: Selection Drawer & Active Step Slider */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Guides Index Drawer */}
        <div className="lg:col-span-4 space-y-5">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search guides..."
              className="w-full bg-zinc-950 border border-zinc-850 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500 transition-colors font-mono"
            />
          </div>

          <div className="space-y-3.5">
            {filteredGuides.map((guide) => {
              const isSelected = guide.id === selectedGuideId;
              
              return (
                <button
                  key={guide.id}
                  onClick={() => handleGuideSelect(guide.id)}
                  className={`w-full p-4 rounded-2xl border text-left flex items-start space-x-4 transition-all hover:scale-[1.01] cursor-pointer ${
                    isSelected 
                      ? "border-amber-500 bg-amber-950/20 text-white shadow-lg shadow-amber-950/40" 
                      : "border-zinc-850 bg-zinc-900/30 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                  }`}
                >
                  <div className={`p-2 rounded-xl bg-zinc-950 border border-zinc-800 ${isSelected ? "text-amber-400 border-amber-500/30" : "text-zinc-500"}`}>
                    {guide.id === "cpr" ? <Heart className="w-5 h-5 animate-pulse" /> : <ShieldAlert className="w-5 h-5" />}
                  </div>

                  <div className="space-y-1 overflow-hidden">
                    <div className="flex items-center space-x-2">
                      <span className="font-sans font-bold text-xs tracking-wide text-white truncate">{guide.title}</span>
                      <span className={`px-1.5 py-0.5 rounded text-[8px] font-mono font-bold tracking-widest ${
                        guide.severity === "critical" ? "bg-red-950/50 text-red-400 border border-red-900/30" : "bg-amber-950/50 text-amber-400 border border-amber-900/30"
                      }`}>
                        {guide.severity.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-[10px] text-zinc-500 line-clamp-2 leading-relaxed font-mono">
                      {guide.shortDescription}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Active Multi-step Guide Interactive Window */}
        <div className="lg:col-span-8 p-6 md:p-8 rounded-3xl bg-zinc-900/60 border border-zinc-850 shadow-2xl relative overflow-hidden space-y-6">
          <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/5 to-transparent pointer-events-none" />

          {/* Guide Header */}
          <div className="flex items-center justify-between border-b border-zinc-850 pb-4 relative z-10">
            <div>
              <p className="font-mono text-[9px] text-amber-500 uppercase tracking-widest">ACTIVE EMERGENCY MANUAL</p>
              <h2 className="text-xl font-sans font-bold text-white tracking-tight">{selectedGuide.title}</h2>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={speakActiveStep}
                className={`p-2.5 rounded-xl border font-mono text-xs font-semibold flex items-center space-x-2 transition-all ${
                  isSpeaking 
                    ? "bg-red-950 text-red-400 border-red-900 hover:bg-red-900 hover:text-white"
                    : "bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-white hover:bg-zinc-850"
                }`}
              >
                {isSpeaking ? <VolumeX className="w-4 h-4 animate-bounce text-red-400" /> : <Volume2 className="w-4 h-4 text-amber-400" />}
                <span>{isSpeaking ? "Mute Guide Voice" : "Listen to Voice Guide"}</span>
              </button>
            </div>
          </div>

          {/* Steps Progress Checklist Indicators */}
          <div className="flex items-center space-x-1.5 overflow-x-auto py-1 relative z-10">
            {selectedGuide.steps.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveStepIdx(idx)}
                className={`flex-1 min-w-[28px] h-2 rounded-full transition-all ${
                  idx === activeStepIdx 
                    ? "bg-amber-500 shadow-md shadow-amber-900" 
                    : completedSteps.includes(idx)
                      ? "bg-emerald-500"
                      : "bg-zinc-800 hover:bg-zinc-700"
                }`}
              />
            ))}
          </div>

          {/* Core Interactive Step Window */}
          <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-850 relative z-10 space-y-6">
            
            {/* Step Marker */}
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-zinc-500 uppercase">STEP {activeStepIdx + 1} OF {selectedGuide.steps.length}</span>
              <button
                onClick={() => handleStepComplete(activeStepIdx)}
                className={`px-3 py-1.5 rounded-lg border font-mono text-[9px] font-bold tracking-widest flex items-center space-x-1.5 transition-all ${
                  completedSteps.includes(activeStepIdx)
                    ? "bg-emerald-950 text-emerald-400 border-emerald-900/40"
                    : "bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-zinc-200"
                }`}
              >
                <CheckCircle className="w-3.5 h-3.5" />
                <span>{completedSteps.includes(activeStepIdx) ? "STEP COMPLETED" : "MARK AS COMPLETE"}</span>
              </button>
            </div>

            {/* Step Body */}
            <div className="space-y-4">
              <h3 className="font-sans font-bold text-base text-white">{activeStep.title}</h3>
              <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">{activeStep.description}</p>
              
              {/* Step Instruction Card */}
              <div className="p-4 rounded-xl bg-zinc-900/80 border-l-4 border-amber-500 text-xs space-y-2">
                <p className="font-mono text-[9px] text-amber-500 uppercase tracking-widest font-semibold">ACTION TO PERFORM IMMEDIATELY</p>
                <p className="text-zinc-200 leading-relaxed font-medium">{activeStep.instruction}</p>
              </div>

              {/* Critical Alert Warnings */}
              {activeStep.criticalWarning && (
                <div className="p-4 rounded-xl bg-red-950/20 border border-red-900/40 text-xs space-y-1">
                  <p className="font-mono text-[9px] text-red-400 uppercase tracking-widest font-bold flex items-center space-x-1.5">
                    <ShieldAlert className="w-3.5 h-3.5 animate-pulse text-red-500" />
                    <span>CRITICAL WARNING CHECKPOINT</span>
                  </p>
                  <p className="text-zinc-400 leading-relaxed">{activeStep.criticalWarning}</p>
                </div>
              )}
            </div>

          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-2 relative z-10 font-mono text-xs">
            <button
              onClick={handlePrevStep}
              disabled={activeStepIdx === 0}
              className={`px-4 py-2.5 rounded-xl border flex items-center space-x-2 ${
                activeStepIdx === 0 
                  ? "border-zinc-850 text-zinc-600 cursor-not-allowed" 
                  : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-white hover:bg-zinc-850"
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>PREVIOUS</span>
            </button>

            <button
              onClick={handleNextStep}
              disabled={activeStepIdx === selectedGuide.steps.length - 1}
              className={`px-4 py-2.5 rounded-xl border flex items-center space-x-2 ${
                activeStepIdx === selectedGuide.steps.length - 1 
                  ? "border-zinc-850 text-zinc-600 cursor-not-allowed" 
                  : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-white hover:bg-zinc-850"
              }`}
            >
              <span>NEXT STEP</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
