import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "25mb" }));
app.use(express.urlencoded({ limit: "25mb", extended: true }));

// Initialize Gemini SDK with telemetry header
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("⚠️ GEMINI_API_KEY is not defined in the environment. AI features will fallback to procedural models.");
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

const ai = getGeminiClient();

// API: Triage Decision Chat
app.post("/api/triage/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    if (!messages || messages.length === 0) {
      return res.status(400).json({ error: "No messages provided." });
    }

    const lastUserMsg = messages[messages.length - 1].text;

    if (!ai) {
      console.warn("⚠️ No API key found, generating high-fidelity procedural triage response.");
      return res.json({ reply: generateProceduralTriageReply(lastUserMsg) });
    }

    // Format history for Gemini SDK
    const formattedContents = messages.map((m: any) => ({
      role: m.sender === "user" ? "user" : "model",
      parts: [{ text: m.text }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction: `You are the ultimate AI Emergency Triage Decision Copilot.
        Your goal is to provide immediate, incredibly clear, step-by-step triage guidance for first responders and victims in distress.
        
        RULES OF ENGAGEMENT:
        1. Always begin with a bold, uppercase 1-2 sentence quick dispatch priority (e.g. "IMMEDIATE ACTION PLAN:").
        2. Use structured numbered lists and markdown bolding for absolute scannability.
        3. Do not use conversational filler (avoid "I hope this helps" or "Oh no, let's look at this").
        4. Integrate a high-priority warning disclaimer if appropriate.
        5. Calm the user down through clear, authoritative, surgical directives.`,
        temperature: 0.15,
      }
    });

    return res.json({ reply: response.text });

  } catch (error: any) {
    console.error("Triage chat error:", error);
    const lastUserMsg = req.body.messages?.[req.body.messages.length - 1]?.text || "";
    return res.json({ reply: generateProceduralTriageReply(lastUserMsg) + " (Mainframe offline - local safety backup active)" });
  }
});

function generateProceduralTriageReply(msg: string): string {
  const query = msg.toLowerCase();
  
  if (query.includes("cpr") || query.includes("cardiac") || query.includes("heart")) {
    return `🚨 **IMMEDIATE RESCUE PROTOCOL: CARDIAC ARREST CPR**
    
1. **CALL 911 / SECURE AED**: Point to someone nearby and state clearly: "Call 911 and bring an AED!"
2. **VERIFY BREATHING**: Lay victim flat on a firm, flat surface. Watch chest for rise/fall (no more than 10 seconds).
3. **COMPRESSIONS**: Place heels of interlocked hands in center of bare chest. Push **hard and fast**: 2 inches deep, 100-120 beats per minute (to the rhythm of 'Stayin Alive').
4. **DO NOT STOP**: Continue compressions until medical dispatch arrives or the AED is ready to analyze.`;
  }
  
  if (query.includes("bleeding") || query.includes("cut") || query.includes("wound") || query.includes("blood")) {
    return `🚨 **IMMEDIATE RESCUE PROTOCOL: SEVERE HEMORRHAGE CONTROL**
    
1. **APPLY DIRECT PRESSURE**: Place sterile gauze or clean cloth directly over wound. Press down with BOTH hands using maximum body force.
2. **ELEVATE**: If on a limb, elevate above heart level while maintaining pressure.
3. **PRESSURE BANDAGE**: Wrap gauze tightly to maintain pressure. If blood leaks through, do NOT remove first layer.
4. **TOURNIQUET**: If arterial bleeding on a limb cannot be stopped, apply tourniquet 2-3 inches above wound. Tighten until bleeding stops. Note time.`;
  }

  if (query.includes("choke") || query.includes("choking") || query.includes("heimlich") || query.includes("throat")) {
    return `🚨 **IMMEDIATE RESCUE PROTOCOL: AIRWAY OBSTRUCTION (CHOKING)**
    
1. **VERIFY**: Ask "Are you choking?". If they can cough/speak, encourage coughing. If they cannot make sound, act.
2. **BACK BLOWS**: Stand behind them, lean them forward horizontal, and deliver 5 sharp blows between shoulder blades with hand heel.
3. **ABDOMINAL THRUSTS**: Wrap arms around waist. Place thumb-side of fist above belly button, grab with other hand, thrust **inward and upward** in quick explosive motions.
4. **UNCONSCIOUS PATH**: If victim goes limp, assist gently to floor, look in mouth (sweep only if object is visible), and begin chest compressions.`;
  }

  if (query.includes("burn") || query.includes("fire") || query.includes("scald") || query.includes("chemical")) {
    return `🚨 **IMMEDIATE RESCUE PROTOCOL: SEVERE BURN MANAGEMENT**
    
1. **STOP AGENT**: Put out flames, turn off electricity, or brush dry chemical powder off skin.
2. **COOL DOWN**: Rinse burn immediately with cool, running tap water for 10-20 minutes. 
3. **DO NOT USE ICE**: Never apply ice, butter, oil, or chemical ointments which trap heat.
4. **LOOSE COVER**: Wrap loosely with sterile non-stick gauze or clean plastic wrap. Do not pop blisters.`;
  }

  return `🚨 **CRISISCOPILOT AI EMERGENCY PROTOCOL RECEPTOR ACTIVE**

Please tell me the exact nature of your emergency.
- To triage **Cardiac arrest**, query: *'CPR'*
- To triage **Severe wounds**, query: *'Severe Bleeding'*
- To triage **Airway blockage**, query: *'Choking'*
- To triage **Thermal or chemical exposure**, query: *'Burns'*

*⚠️ Always prioritize calling 911/112 before engaging in secondary decision tools.*`;
}

// Setup Vite Dev server or Serve Static files in Production
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 CrisisCopilot AI server listening on http://localhost:${PORT}`);
  });
}

setupServer();
