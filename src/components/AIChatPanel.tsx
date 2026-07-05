import React, { useState, useEffect, useRef } from "react";
import { ChatMessage } from "../types";
import { 
  Send, 
  ShieldAlert, 
  Volume2, 
  VolumeX, 
  AlertCircle, 
  RotateCcw, 
  Activity, 
  HelpCircle,
  MessageSquare,
  Sparkles
} from "lucide-react";

export default function AIChatPanel() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Default welcome greeting
  useEffect(() => {
    setMessages([
      {
        id: "welcome",
        sender: "ai",
        text: "🚨 **CrisisCopilot AI Triage Mainframe online.**\n\nI am your real-time emergency decision assistant. Tell me what medical or environmental emergency you are facing (e.g., *'Someone is choking'*, *'Severe arterial cut'*). I will formulate a clean, actionable step-by-step checklist instantly.\n\n*⚠️ DISCLAIMER: CrisisCopilot AI is for educational triage support only. If a life is in danger, call 911 or your local emergency services immediately.*",
        timestamp: new Date()
      }
    ]);
  }, []);

  // Auto-scroll to bottom of conversation
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Handle Speech read-aloud toggle
  const handleSpeakText = (text: string, msgId: string) => {
    if ("speechSynthesis" in window) {
      if (speakingMessageId === msgId) {
        window.speechSynthesis.cancel();
        setSpeakingMessageId(null);
      } else {
        window.speechSynthesis.cancel();
        
        // Remove markdown formatting characters for clean speech
        const cleanText = text.replace(/[*_#`~🚨⚠️]/g, "");
        const utterance = new SpeechSynthesisUtterance(cleanText);
        
        utterance.onend = () => setSpeakingMessageId(null);
        utterance.onerror = () => setSpeakingMessageId(null);
        setSpeakingMessageId(msgId);
        window.speechSynthesis.speak(utterance);
      }
    } else {
      alert("Voice guide is not supported in this browser version.");
    }
  };

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: "user-" + Date.now(),
      sender: "user",
      text: textToSend,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);
    setInputValue("");

    try {
      const response = await fetch("/api/triage/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(m => ({
            sender: m.sender,
            text: m.text
          }))
        })
      });

      if (!response.ok) {
        throw new Error("Unable to contact emergency decision mainframe.");
      }

      const data = await response.json();
      
      const aiMsg: ChatMessage = {
        id: "ai-" + Date.now(),
        sender: "ai",
        text: data.reply,
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, aiMsg]);

    } catch (err: any) {
      console.error(err);
      const errMsg: ChatMessage = {
        id: "err-" + Date.now(),
        sender: "system",
        text: `⚠️ TELEMETRY CONNECTION TIMEOUT: ${err.message || "Failed to reach emergency decision server. Please refer to offline manuals."}`,
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePresetTrigger = (promptText: string) => {
    handleSendMessage(promptText);
  };

  const resetChat = () => {
    if (window.confirm("Reset active emergency triage conversation?")) {
      setMessages([
        {
          id: "welcome",
          sender: "ai",
          text: "🚨 **CrisisCopilot AI Triage Mainframe online.**\n\nI am your real-time emergency decision assistant. Tell me what medical or environmental emergency you are facing (e.g., *'Someone is choking'*, *'Severe arterial cut'*). I will formulate a clean, actionable step-by-step checklist instantly.\n\n*⚠️ DISCLAIMER: CrisisCopilot AI is for educational triage support only. If a life is in danger, call 911 or your local emergency services immediately.*",
          timestamp: new Date()
        }
      ]);
      window.speechSynthesis.cancel();
      setSpeakingMessageId(null);
    }
  };

  const presetEmergencyButtons = [
    { label: "Cardiac CPR Guide", query: "CPR instruction step by step" },
    { label: "Severe Bleeding Control", query: "Severe bleeding direct pressure and tourniquet guide" },
    { label: "Choking (Heimlich)", query: "Aconscious victim is choking, Heimlich maneuver guide" },
    { label: "Chemical Burn Protocol", query: "Chemical burn protocol safety steps" }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12 space-y-6">
      
      {/* Disclaimer Alert Box */}
      <div className="p-4 rounded-2xl bg-red-950/20 border border-red-900/40 text-xs flex items-start space-x-3 text-red-400">
        <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5 animate-pulse" />
        <div className="space-y-1">
          <p className="font-bold tracking-wide">CRITICAL LIFE SAFETY WARNING</p>
          <p className="leading-relaxed text-zinc-400">
            If you or someone nearby is experiencing a life-threatening medical crisis (such as unconsciousness, stroke symptoms, chest pain, or massive bleeding), immediately call <span className="text-red-400 font-bold">911</span> or your national dispatcher. Do not delay emergency response while chatting with this system.
          </p>
        </div>
      </div>

      <div className="p-6 rounded-3xl bg-zinc-900/60 border border-zinc-850 shadow-2xl relative overflow-hidden flex flex-col h-[70vh]">
        <div className="absolute inset-0 bg-gradient-to-tr from-red-500/5 to-transparent pointer-events-none" />

        {/* Advisor Header bar */}
        <div className="flex items-center justify-between border-b border-zinc-850 pb-4 relative z-10">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-red-950 border border-red-800/30 text-red-400">
              <Activity className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h2 className="font-sans font-bold text-sm text-white flex items-center space-x-1.5">
                <span>AI Emergency Triage Decision Copilot</span>
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-900/30">ONLINE</span>
              </h2>
              <p className="text-[10px] text-zinc-500 font-mono tracking-wider">SECURE END-TO-END GEMINI ENCRYPTED TUNNEL</p>
            </div>
          </div>

          <button
            onClick={resetChat}
            className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-850 text-zinc-400 hover:text-white hover:bg-zinc-850 transition-colors cursor-pointer"
            title="Reset Chat"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Preset quick buttons */}
        {messages.length === 1 && (
          <div className="py-4 border-b border-zinc-900 relative z-10">
            <p className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider mb-2 flex items-center space-x-1">
              <Sparkles className="w-3 h-3 text-red-500" />
              <span>RAPID DIAL PROTOCOLS</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {presetEmergencyButtons.map((btn, idx) => (
                <button
                  key={idx}
                  onClick={() => handlePresetTrigger(btn.query)}
                  className="px-3.5 py-2 rounded-xl bg-zinc-950 border border-zinc-850 text-zinc-300 hover:text-white hover:border-red-500/50 hover:bg-red-950/20 text-xs font-mono transition-all cursor-pointer"
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Conversation flow Viewport */}
        <div className="flex-1 overflow-y-auto py-6 space-y-4 pr-1 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">
          {messages.map((msg) => {
            const isUser = msg.sender === "user";
            const isSys = msg.sender === "system";
            
            return (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-[85%] ${isUser ? "ml-auto flex-row-reverse" : "mr-auto"}`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border text-xs font-sans font-bold ${
                  isUser 
                    ? "bg-zinc-950 border-zinc-800 text-zinc-400" 
                    : "bg-red-950 border-red-900 text-red-400"
                }`}>
                  {isUser ? "U" : "COPILOT"}
                </div>

                <div className="space-y-1.5">
                  <div className={`p-4 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap ${
                    isUser 
                      ? "bg-red-600 text-white shadow-md shadow-red-950/40" 
                      : isSys
                        ? "bg-red-950/20 border border-red-900/30 text-red-400 font-mono"
                        : "bg-zinc-950 border border-zinc-850 text-zinc-300"
                  }`}>
                    {msg.text}
                  </div>

                  {!isUser && !isSys && (
                    <div className="flex justify-end pr-1.5">
                      <button
                        onClick={() => handleSpeakText(msg.text, msg.id)}
                        className="p-1 rounded hover:bg-zinc-950 transition-colors text-zinc-500 hover:text-zinc-200 cursor-pointer"
                        title="Voice guide readout"
                      >
                        {speakingMessageId === msg.id ? (
                          <VolumeX className="w-3.5 h-3.5 text-red-400 animate-pulse" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
          
          {isLoading && (
            <div className="flex items-center space-x-2 p-3 rounded-2xl bg-zinc-950 border border-zinc-850 text-zinc-500 text-[10px] font-mono animate-pulse max-w-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-ping" />
              <span>Analyzing triage protocols...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* User prompt input form */}
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(inputValue);
          }}
          className="pt-4 border-t border-zinc-850 relative z-10 bg-zinc-900"
        >
          <div className="flex items-center gap-3 bg-zinc-950 border border-zinc-800 rounded-2xl px-4 py-2 focus-within:border-red-500 transition-colors">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Query emergency details (e.g. 'How to treat third-degree fire burns?')"
              className="flex-1 bg-transparent border-none text-xs text-white focus:outline-none py-2 placeholder-zinc-500"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isLoading}
              className="p-2.5 bg-red-600 hover:bg-red-500 disabled:opacity-30 rounded-xl text-white transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>

      </div>

    </div>
  );
}
