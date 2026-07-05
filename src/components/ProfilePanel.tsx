import React, { useState, useEffect } from "react";
import { EmergencyContact, MedicalProfile } from "../types";
import { 
  UserCheck, 
  Plus, 
  Trash2, 
  Save, 
  ShieldAlert, 
  Lock, 
  Download, 
  Activity, 
  Check,
  AlertTriangle,
  Contact2
} from "lucide-react";

export default function ProfilePanel() {
  const [profile, setProfile] = useState<MedicalProfile>({
    fullName: "",
    birthDate: "",
    bloodType: "O+",
    allergies: "",
    conditions: "",
    medications: "",
    isOrganDonor: false,
    insuranceProvider: "",
    insurancePolicyNumber: ""
  });

  const [contacts, setContacts] = useState<EmergencyContact[]>([]);
  const [newContact, setNewContact] = useState<{ name: string; relationship: string; phone: string; isPrimary: boolean }>({
    name: "",
    relationship: "",
    phone: "",
    isPrimary: false
  });

  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [showCardOverlay, setShowCardOverlay] = useState<boolean>(false);

  // Load from localStorage on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem("medical_profile");
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }

    const savedContacts = localStorage.getItem("emergency_contacts");
    if (savedContacts) {
      setContacts(JSON.parse(savedContacts));
    } else {
      // Default sample contacts
      const defaultContacts = [
        { id: "c1", name: "Sarah Connor", relationship: "Spouse", phone: "+1 (555) 019-8833", isPrimary: true },
        { id: "c2", name: "Dr. Peter Silberman", relationship: "Primary Physician", phone: "+1 (555) 012-9900", isPrimary: false }
      ];
      setContacts(defaultContacts);
      localStorage.setItem("emergency_contacts", JSON.stringify(defaultContacts));
    }
  }, []);

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const val = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    
    setProfile(prev => ({
      ...prev,
      [name]: val
    }));
    setIsSaved(false);
  };

  const handleSaveProfile = () => {
    localStorage.setItem("medical_profile", JSON.stringify(profile));
    localStorage.setItem("emergency_contacts", JSON.stringify(contacts));
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleAddContact = () => {
    if (!newContact.name || !newContact.phone) return;
    
    const contactToAdd: EmergencyContact = {
      id: "contact-" + Date.now(),
      name: newContact.name,
      relationship: newContact.relationship,
      phone: newContact.phone,
      isPrimary: newContact.isPrimary
    };

    // If making this one primary, make other ones secondary
    let updated = [...contacts];
    if (newContact.isPrimary) {
      updated = updated.map(c => ({ ...c, isPrimary: false }));
    }
    
    updated.push(contactToAdd);
    setContacts(updated);
    localStorage.setItem("emergency_contacts", JSON.stringify(updated));

    // Reset input
    setNewContact({ name: "", relationship: "", phone: "", isPrimary: false });
    setIsSaved(false);
  };

  const handleDeleteContact = (id: string) => {
    const updated = contacts.filter(c => c.id !== id);
    setContacts(updated);
    localStorage.setItem("emergency_contacts", JSON.stringify(updated));
    setIsSaved(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 md:py-12 space-y-8 relative">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-zinc-900">
        <div className="space-y-1">
          <h1 className="text-2xl font-sans font-bold tracking-tight text-white flex items-center space-x-2">
            <UserCheck className="w-6 h-6 text-emerald-400" />
            <span>First Responder Medical ID</span>
          </h1>
          <p className="text-zinc-400 text-xs">
            Configure your secure emergency profile. This data remains 100% offline inside your browser local isolation storage.
          </p>
        </div>

        {/* Sync Controls */}
        <div className="flex items-center space-x-3 text-xs font-mono">
          <button
            onClick={() => setShowCardOverlay(true)}
            className="px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-850 text-zinc-400 hover:text-white flex items-center space-x-2"
          >
            <Download className="w-4 h-4 text-emerald-400" />
            <span>LAUNCH RESCUE LOCK-CARD</span>
          </button>
          
          <button
            onClick={handleSaveProfile}
            className={`px-4 py-2.5 rounded-xl text-white font-bold tracking-wide flex items-center space-x-2 transition-all ${
              isSaved 
                ? "bg-emerald-600 border border-emerald-500" 
                : "bg-red-600 hover:bg-red-500 border border-red-500"
            }`}
          >
            {isSaved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
            <span>{isSaved ? "ALL SAVED" : "SAVE MEDICAL ID"}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Columns: Medical profile form details */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 md:p-8 rounded-3xl bg-zinc-900/60 border border-zinc-850 shadow-xl space-y-6">
            <div className="flex items-center space-x-2 border-b border-zinc-850 pb-3">
              <Activity className="w-5 h-5 text-red-500" />
              <h2 className="font-sans font-bold text-base text-white">Physiological & Medical Profile</h2>
            </div>

            {/* Form grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs font-mono text-zinc-400">
              
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="block text-zinc-500 uppercase font-semibold">Full Legal Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={profile.fullName}
                  onChange={handleProfileChange}
                  placeholder="e.g. John Doe"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-red-500"
                />
              </div>

              {/* Birthdate */}
              <div className="space-y-1.5">
                <label className="block text-zinc-500 uppercase font-semibold">Date of Birth</label>
                <input
                  type="text"
                  name="birthDate"
                  value={profile.birthDate}
                  onChange={handleProfileChange}
                  placeholder="e.g. MM/DD/YYYY"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-red-500"
                />
              </div>

              {/* Blood Type Selector */}
              <div className="space-y-1.5">
                <label className="block text-zinc-500 uppercase font-semibold">Blood Type Indicator</label>
                <select
                  name="bloodType"
                  value={profile.bloodType}
                  onChange={handleProfileChange}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-red-500 cursor-pointer"
                >
                  {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((bt) => (
                    <option key={bt} value={bt}>{bt}</option>
                  ))}
                </select>
              </div>

              {/* Organ Donor Toggle */}
              <div className="space-y-1.5 flex flex-col justify-end">
                <label className="flex items-center space-x-3 cursor-pointer p-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-zinc-300">
                  <input
                    type="checkbox"
                    name="isOrganDonor"
                    checked={profile.isOrganDonor}
                    onChange={handleProfileChange}
                    className="h-4 w-4 rounded bg-zinc-900 border-zinc-700 text-red-600 focus:ring-0 cursor-pointer"
                  />
                  <span>Declared Organ Donor</span>
                </label>
              </div>

              {/* Allergies */}
              <div className="sm:col-span-2 space-y-1.5">
                <label className="block text-zinc-500 uppercase font-semibold">Severe Allergies (Food, Meds, Environmental)</label>
                <textarea
                  name="allergies"
                  value={profile.allergies}
                  onChange={handleProfileChange}
                  placeholder="e.g. Penicillin, Peanuts (Carries EpiPen)"
                  rows={2}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-red-500 leading-relaxed"
                />
              </div>

              {/* Chronic Conditions */}
              <div className="sm:col-span-2 space-y-1.5">
                <label className="block text-zinc-500 uppercase font-semibold">Chronic Conditions or Conditions</label>
                <textarea
                  name="conditions"
                  value={profile.conditions}
                  onChange={handleProfileChange}
                  placeholder="e.g. Type-1 Diabetes, Asthma, Epilepsy"
                  rows={2}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-red-500 leading-relaxed"
                />
              </div>

              {/* Current Medications */}
              <div className="sm:col-span-2 space-y-1.5">
                <label className="block text-zinc-500 uppercase font-semibold">Current Critical Medications</label>
                <textarea
                  name="medications"
                  value={profile.medications}
                  onChange={handleProfileChange}
                  placeholder="e.g. Insulin, Albuterol Inhaler as needed"
                  rows={2}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-red-500 leading-relaxed"
                />
              </div>

              {/* Insurance Provider */}
              <div className="space-y-1.5">
                <label className="block text-zinc-500 uppercase font-semibold">Medical Insurance Provider</label>
                <input
                  type="text"
                  name="insuranceProvider"
                  value={profile.insuranceProvider}
                  onChange={handleProfileChange}
                  placeholder="e.g. Blue Shield Blue Cross"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-red-500"
                />
              </div>

              {/* Insurance Policy */}
              <div className="space-y-1.5">
                <label className="block text-zinc-500 uppercase font-semibold">Policy or Group ID</label>
                <input
                  type="text"
                  name="insurancePolicyNumber"
                  value={profile.insurancePolicyNumber}
                  onChange={handleProfileChange}
                  placeholder="e.g. POL-992283-A"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-red-500"
                />
              </div>

            </div>
          </div>
        </div>

        {/* Right Columns: Emergency contacts addition and view */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-3xl bg-zinc-900/60 border border-zinc-850 shadow-xl space-y-6">
            <div className="flex items-center space-x-2 border-b border-zinc-850 pb-3">
              <Contact2 className="w-5 h-5 text-red-500" />
              <h2 className="font-sans font-bold text-base text-white">Emergency Contacts ({contacts.length})</h2>
            </div>

            {/* List existing */}
            <div className="space-y-3">
              {contacts.map((c) => (
                <div 
                  key={c.id}
                  className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-850 flex items-center justify-between font-mono text-xs text-zinc-400 hover:border-zinc-700 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 text-white">
                      <span className="font-sans font-bold text-sm tracking-wide">{c.name}</span>
                      {c.isPrimary && (
                        <span className="px-1.5 py-0.5 rounded text-[8px] bg-red-950 text-red-400 border border-red-800/40">PRIMARY</span>
                      )}
                    </div>
                    <p className="text-[10px] text-zinc-500">Relationship: {c.relationship} | Phone: {c.phone}</p>
                  </div>
                  
                  <button
                    onClick={() => handleDeleteContact(c.id)}
                    className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-500 hover:text-red-500 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Add new contact form */}
            <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-850 space-y-4 font-mono text-xs">
              <p className="text-[10px] text-zinc-500 uppercase tracking-wider">Add New Contact</p>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[9px] text-zinc-500 uppercase">Contact Name</label>
                  <input
                    type="text"
                    value={newContact.name}
                    onChange={(e) => setNewContact(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g. Sarah Connor"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-white focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] text-zinc-500 uppercase">Relationship</label>
                  <input
                    type="text"
                    value={newContact.relationship}
                    onChange={(e) => setNewContact(prev => ({ ...prev, relationship: e.target.value }))}
                    placeholder="e.g. Spouse"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3">
                <div className="space-y-1">
                  <label className="text-[9px] text-zinc-500 uppercase">Phone Number</label>
                  <input
                    type="text"
                    value={newContact.phone}
                    onChange={(e) => setNewContact(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="e.g. +1 (555) 019-8833"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center space-x-2.5 cursor-pointer text-zinc-300">
                  <input
                    type="checkbox"
                    checked={newContact.isPrimary}
                    onChange={(e) => setNewContact(prev => ({ ...prev, isPrimary: e.target.checked }))}
                    className="h-3.5 w-3.5 bg-zinc-900 border-zinc-700 text-red-600 rounded"
                  />
                  <span>Mark as Primary Responder</span>
                </label>

                <button
                  onClick={handleAddContact}
                  className="px-4 py-2 bg-red-950 text-red-400 hover:bg-red-900 hover:text-white rounded-lg border border-red-900/40 font-sans font-bold flex items-center space-x-1"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add</span>
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Lockscreen card summary overlay popup */}
      {showCardOverlay && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-[360px] rounded-3xl bg-zinc-950 border-4 border-red-500 p-6 space-y-6 shadow-2xl relative font-sans text-xs">
            
            {/* Red Alert warning bar */}
            <div className="bg-red-600 text-white font-bold p-3 rounded-xl text-center flex flex-col items-center justify-center">
              <ShieldAlert className="w-6 h-6 animate-pulse mb-1" />
              <span className="tracking-widest font-mono text-[11px]">EMERGENCY LOCKSCREEN MEDICAL CARD</span>
              <span className="text-[9px] font-mono font-medium tracking-wide">SCANNABLE MEDICAL PROFILE</span>
            </div>

            {/* Medical profile summary */}
            <div className="space-y-4 bg-zinc-900 p-4 rounded-2xl border border-zinc-800 font-mono text-zinc-400 leading-loose">
              <div className="border-b border-zinc-800 pb-2">
                <p className="text-[10px] text-zinc-500 uppercase">PATIENT IDENTIFICATION</p>
                <p className="text-sm font-sans font-bold text-white mt-0.5">{profile.fullName || "John Doe"}</p>
                <p className="text-[11px]">Born: {profile.birthDate || "01/01/1990"}</p>
              </div>

              <div className="border-b border-zinc-800 pb-2 flex justify-between">
                <div>
                  <p className="text-[10px] text-zinc-500 uppercase">BLOOD TYPE</p>
                  <p className="text-base font-sans font-black text-red-400">{profile.bloodType}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-zinc-500 uppercase">ORGAN DONOR</p>
                  <p className="text-base font-sans font-black text-white">{profile.isOrganDonor ? "YES" : "NO"}</p>
                </div>
              </div>

              {profile.allergies && (
                <div className="border-b border-zinc-800 pb-2">
                  <p className="text-[10px] text-zinc-500 uppercase font-semibold flex items-center space-x-1">
                    <AlertTriangle className="w-3.5 h-3.5 text-red-500 animate-pulse" />
                    <span>SEVERE ALLERGIES</span>
                  </p>
                  <p className="text-[11px] text-white font-bold leading-tight mt-0.5">{profile.allergies}</p>
                </div>
              )}

              {profile.conditions && (
                <div className="border-b border-zinc-800 pb-2">
                  <p className="text-[10px] text-zinc-500 uppercase">MEDICAL CONDITIONS</p>
                  <p className="text-[11px] text-zinc-300 leading-tight mt-0.5">{profile.conditions}</p>
                </div>
              )}

              {profile.medications && (
                <div className="border-b border-zinc-800 pb-2">
                  <p className="text-[10px] text-zinc-500 uppercase">CURRENT MEDS</p>
                  <p className="text-[11px] text-zinc-300 leading-tight mt-0.5">{profile.medications}</p>
                </div>
              )}

              <div>
                <p className="text-[10px] text-zinc-500 uppercase font-semibold">PRIMARY RESCUE CONTACTS</p>
                {contacts.map((c) => (
                  <p key={c.id} className="text-[11px] text-white font-medium mt-0.5 leading-tight">
                    {c.name} ({c.relationship}): {c.phone}
                  </p>
                ))}
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              <button
                onClick={() => setShowCardOverlay(false)}
                className="flex-1 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white font-mono text-[10px]"
              >
                CLOSE CARD VIEW
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
