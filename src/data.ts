import { MapServiceNode, EmergencyGuide } from "./types";

export const MOCK_SERVICES: MapServiceNode[] = [
  {
    id: "med-1",
    name: "Valley Memorial Emergency Center",
    type: "hospital",
    lat: 37.7749,
    lng: -122.4194,
    distance: 0.8,
    duration: 3,
    phone: "(555) 019-2831",
    address: "742 Evergreen Terrace, Sector 4",
    isOpen: true,
    specialty: "Level I Trauma Center, Neonatal ICU",
    rating: 4.8
  },
  {
    id: "med-2",
    name: "Metro West Medical Clinic",
    type: "clinic",
    lat: 37.7833,
    lng: -122.4167,
    distance: 1.4,
    duration: 6,
    phone: "(555) 014-9988",
    address: "1090 Pine Boulevard, Suite B",
    isOpen: true,
    specialty: "Urgent Care, Cardiology Services",
    rating: 4.2
  },
  {
    id: "med-3",
    name: "24/7 Safety First Pharmacy",
    type: "pharmacy",
    lat: 37.7699,
    lng: -122.4468,
    distance: 2.1,
    duration: 8,
    phone: "(555) 012-4411",
    address: "440 Castro Street",
    isOpen: true,
    specialty: "24-Hour Emergency Prescriptions, Vaccines",
    rating: 4.6
  },
  {
    id: "med-4",
    name: "St. Jude Trauma Hospital",
    type: "trauma",
    lat: 37.7519,
    lng: -122.4114,
    distance: 3.5,
    duration: 12,
    phone: "(555) 018-7722",
    address: "2100 Potrero Ave",
    isOpen: true,
    specialty: "Level II Trauma, Burn Care Unit",
    rating: 4.9
  },
  {
    id: "med-5",
    name: "Crestview Urgent Care Center",
    type: "clinic",
    lat: 37.7994,
    lng: -122.4008,
    distance: 2.8,
    duration: 9,
    phone: "(555) 017-3311",
    address: "898 Montgomery St",
    isOpen: false,
    specialty: "Primary urgent pediatric/adult care",
    rating: 4.0
  }
];

export const EMERGENCY_GUIDES: EmergencyGuide[] = [
  {
    id: "cpr",
    title: "Cardiopulmonary Resuscitation (CPR)",
    category: "cardiac",
    severity: "critical",
    icon: "HeartPulse",
    shortDescription: "Immediate emergency procedure for cardiac arrest when breathing or heartbeat has stopped.",
    steps: [
      {
        title: "Verify Scene Safety & Consciousness",
        description: "Ensure the surroundings are entirely safe. Shake the victim's shoulders gently and shout 'Are you okay?'.",
        instruction: "If unresponsive, proceed immediately. If others are present, point to someone specifically and say: 'Call 911 and get an AED!'",
        criticalWarning: "Do not leave the victim unless absolutely necessary to get help."
      },
      {
        title: "Check for Normal Breathing",
        description: "Look at the chest for rise and fall, and listen for breathing sounds for no more than 10 seconds.",
        instruction: "If the victim is not breathing, or only gasping, position them flat on their back on a firm, flat surface.",
        criticalWarning: "Agonal gasps are NOT normal breathing; treat them as cardiac arrest."
      },
      {
        title: "Perform Chest Compressions",
        description: "Place the heel of one hand in the center of the chest (lower half of the breastbone). Interlock your other hand on top.",
        instruction: "Push hard and fast: Compress at least 2 to 2.4 inches deep at a rate of 100 to 120 compressions per minute (to the beat of 'Stayin' Alive'). Allow chest to fully recoil between compressions.",
        criticalWarning: "Keep your elbows locked and shoulders directly over your hands for maximal leverage."
      },
      {
        title: "Provide Rescue Breaths (If Trained)",
        description: "Tilt the head back gently, lift the chin to open the airway. Pinch the nose shut and cover their mouth with yours.",
        instruction: "Give 2 rescue breaths (1 second each), ensuring the chest visibly rises. Deliver 30 compressions followed by 2 breaths. Repeat this cycle.",
        criticalWarning: "If untrained, perform Hands-Only CPR (continuous, high-speed chest compressions with no breaths)."
      },
      {
        title: "Utilize an AED (Defibrillator)",
        description: "As soon as an Automated External Defibrillator (AED) arrives, turn it on immediately.",
        instruction: "Apply pads to the bare chest as shown in the AED diagram. Stop compressions and let the AED analyze the heart rhythm. If a shock is advised, ensure NO ONE is touching the victim, then press the shock button. Immediately resume CPR after the shock.",
        criticalWarning: "Ensure the victim's chest is dry before applying pads."
      }
    ]
  },
  {
    id: "choking",
    title: "Choking (Heimlich Maneuver)",
    category: "first-aid",
    severity: "critical",
    icon: "ShieldAlert",
    shortDescription: "Relieving severe airway obstruction in a conscious pediatric or adult victim.",
    steps: [
      {
        title: "Identify Severe Airway Obstruction",
        description: "Ask 'Are you choking?'. Look for the universal choking sign (clutching neck), weak or absent cough, or bluish skin.",
        instruction: "If the victim can speak, cough, or breathe, encourage active coughing. If they cannot speak or breathe, act immediately.",
        criticalWarning: "Do not perform abdominal thrusts if the person is coughing forcefully."
      },
      {
        title: "Give 5 Back Blows",
        description: "Stand slightly behind the victim. Support their chest with one hand and lean them forward so their airway is horizontal.",
        instruction: "Deliver 5 sharp, separate blows with the heel of your hand between the victim's shoulder blades.",
        criticalWarning: "Ensure you lean them forward so the lodged object escapes rather than sliding further down."
      },
      {
        title: "Perform 5 Abdominal Thrusts (Heimlich)",
        description: "Stand behind the victim. Wrap your arms around their waist. Lean them slightly forward.",
        instruction: "Make a fist with one hand. Place the thumb side of your fist slightly above the belly button, well below the breastbone. Grasp your fist with the other hand. Press forcefully inward and upward in quick, explosive thrusts.",
        criticalWarning: "Perform thrusts with enough force to dislodge the object, but avoid compressing the ribs/sternum."
      },
      {
        title: "Alternate Cycles",
        description: "Continue alternating 5 back blows and 5 abdominal thrusts until the object is expelled or the victim becomes unconscious.",
        instruction: "If the victim goes unconscious, assist them gently to the floor and begin immediate CPR (inspecting the mouth for the object during compressions).",
        criticalWarning: "Never perform blind finger sweeps; you may push the object deeper."
      }
    ]
  },
  {
    id: "bleeding",
    title: "Severe Hemorrhage / Bleeding Control",
    category: "trauma",
    severity: "high",
    icon: "Flame",
    shortDescription: "Stopping life-threatening arterial or venous bleeding from lacerations or amputations.",
    steps: [
      {
        title: "Apply Direct Pressure",
        description: "Expose the wound. Place clean gauze, sterile dressing, or clean cloth directly over the bleeding site.",
        instruction: "Press down with maximum physical force using both hands. Maintain firm, uninterrupted pressure.",
        criticalWarning: "Do NOT lift the dressing to check if bleeding has stopped; this disrupts clot formation."
      },
      {
        title: "Apply Pressure Bandage",
        description: "Wrap gauze firmly over the dressing to maintain pressure.",
        instruction: "If bleeding bleeds through the first bandage, do not remove it. Add more dressings on top and continue pressing.",
        criticalWarning: "Monitor extremities for color and warmth to ensure circulation isn't entirely cut off unless a tourniquet is active."
      },
      {
        title: "Deploy Tourniquet (For Extremities Only)",
        description: "If direct pressure fails to control severe arterial bleeding on a limb, use a tourniquet.",
        instruction: "Place the tourniquet 2-3 inches above the wound (never directly on a joint). Tighten the windlass rod until the bleeding stops and the distal pulse is gone. Secure the rod and write the exact application time on the tourniquet.",
        criticalWarning: "Once applied, do NOT loosen or remove the tourniquet; this must only be done in a hospital."
      }
    ]
  },
  {
    id: "burns",
    title: "Severe Thermal & Chemical Burns",
    category: "environmental",
    severity: "moderate",
    icon: "ShieldX",
    shortDescription: "Managing heat, electrical, or chemical burns to preserve tissue integrity and prevent shock.",
    steps: [
      {
        title: "Stop the Burning Process",
        description: "Extinguish flames, turn off power sources, or flush away chemical agents.",
        instruction: "For chemical burns, brush off dry chemicals using protective gloves, then flush continuously with cool water for 20 minutes.",
        criticalWarning: "Do not put yourself at risk of electrical shock or chemical contact."
      },
      {
        title: "Cool the Burn",
        description: "Use cool, running tap water on the burned area for 10 to 20 minutes.",
        instruction: "Cooling reduces skin temperature and limits depth of injury.",
        criticalWarning: "Never use ice, ice water, butter, oil, or ointments, which trap heat and worsen tissue damage."
      },
      {
        title: "Protect with Sterile Cover",
        description: "Cover the burn loosely with a clean, sterile, non-adherent gauze bandage or clean plastic wrap.",
        instruction: "Keep the patient warm to prevent hypothermia, which is common in large surface area burns.",
        criticalWarning: "Do not pop or drain blisters, as this exposes raw skin to serious infection risks."
      }
    ]
  }
];
