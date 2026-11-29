// Edit this file to suit your organisation. No other file needs changing.
window.LAB_CONFIG = {
  bookTitle: "A Strategic Guide to AI in Healthcare: From Awareness to Implementation",
  // AI platforms shown as buttons in every lab. Remove any your organisation does not allow,
  // or add your own (for example an internal assistant).
  platforms: [
    { name: "Microsoft Copilot", url: "https://copilot.microsoft.com/", note: "Used in many NHS organisations" },
    { name: "ChatGPT", url: "https://chatgpt.com/" },
    { name: "Claude", url: "https://claude.ai/new" },
    { name: "Gemini", url: "https://gemini.google.com/app" }
  ],
  // Roles a learner can choose. "lens" is added to every prompt so the AI answers for that role.
  roles: [
    { id: "leader",  name: "Hospital management / leadership", lens: "I am a hospital executive responsible for strategy, budget and risk." },
    { id: "doctor",  name: "Doctor", lens: "I am a practising doctor who sees patients every day." },
    { id: "dean",    name: "Dean / medical educator", lens: "I am a dean responsible for medical and health professional education." },
    { id: "head",    name: "Department head", lens: "I lead a clinical department and manage its staff, rota and performance." },
    { id: "radiol",  name: "Radiologist", lens: "I am a radiologist who reports imaging studies." },
    { id: "nurse",   name: "Nurse", lens: "I am a registered nurse working on a busy ward." },
    { id: "physio",  name: "Physiotherapist", lens: "I am a physiotherapist running rehabilitation clinics." }
  ],
  safety: "Practice material only. Every patient, name and number in these labs is invented. Never type real patient details into an AI tool unless your organisation has approved that tool for that purpose."
};
