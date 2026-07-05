export enum ViewState {
  LANDING = "landing",
  SOS = "sos",
  MAP = "map",
  GUIDES = "guides",
  PROFILE = "profile",
  CHAT = "chat"
}

export interface EmergencyContact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  isPrimary: boolean;
}

export interface MedicalProfile {
  fullName: string;
  birthDate: string;
  bloodType: string;
  allergies: string;
  conditions: string;
  medications: string;
  isOrganDonor: boolean;
  insuranceProvider: string;
  insurancePolicyNumber: string;
}

export interface MapServiceNode {
  id: string;
  name: string;
  type: "hospital" | "trauma" | "pharmacy" | "clinic";
  lat: number;
  lng: number;
  distance: number; // in miles/km
  duration: number; // transit duration in mins
  phone: string;
  address: string;
  isOpen: boolean;
  specialty?: string;
  rating?: number;
}

export interface EmergencyGuide {
  id: string;
  title: string;
  category: "cardiac" | "first-aid" | "trauma" | "environmental";
  severity: "critical" | "high" | "moderate";
  icon: string;
  shortDescription: string;
  steps: {
    title: string;
    description: string;
    instruction: string;
    criticalWarning?: string;
  }[];
}

export interface ChatMessage {
  id: string;
  sender: "user" | "ai" | "system";
  text: string;
  timestamp: Date;
}
