// Page versions matched to each Google Ads ad group.
// Every version uses the same layout; only the words, the first form option and
// the review order change.

export const PROJECT_TYPES = [
  { value: "full-remodel", label: "Full Bathroom Remodel" },
  { value: "shower-remodel", label: "Shower Remodel" },
  { value: "tub-to-shower", label: "Tub to Shower Conversion" },
  { value: "walk-in-safety", label: "Walk-In / Safety Shower" },
];

const FAST = "Fast Turnaround (Some Projects Completed in 2–3 Days)";
const FINANCING = "Financing Options Available";

export const VARIANTS = {
  main: {
    id: "main",
    title: "Apex Bath Remodeling Pros | Bathroom Remodeling Dallas-Fort Worth",
    h1: "Bathroom Remodeling in Dallas–Fort Worth Done Right — Without the Stress",
    sub: "Full bathroom remodels, custom designs, and fast, professional installation by a trusted local team with 50+ years of combined experience.",
    bullets: [
      "Full Bathroom Remodels (Not Just Showers)",
      "Custom Designs Tailored to Your Home",
      FAST,
      FINANCING,
    ],
    formTitle: "Get Your Free Estimate",
    projectType: "full-remodel",
    reviewOrder: null,
    proof: { text: "From start to finish they delivered everything they promised. Highly recommend!", name: "Robert" },
  },
  "tub-to-shower": {
    id: "tub-to-shower",
    title: "Tub to Shower Conversion Dallas-Fort Worth | Apex Bath Remodeling Pros",
    h1: "Tub-to-Shower Conversions in Dallas–Fort Worth",
    sub: "Swap your old tub for a modern walk-in shower, installed by a licensed local team with 50+ years of combined experience.",
    bullets: [
      "Old Tub Out, Modern Walk-In Shower In",
      "Low-Threshold Entry for Easier, Safer Access",
      FAST,
      FINANCING,
    ],
    formTitle: "Get Your Free Tub-to-Shower Estimate",
    projectType: "tub-to-shower",
    reviewOrder: ["Carlos Jones", "Frank Dowler", "Phillip Chapman", "Robert"],
    proof: { text: "My new apex bathroom is absolutely stunning … they completed all the work in two days.", name: "Carlos Jones" },
  },
  "shower-remodel": {
    id: "shower-remodel",
    title: "Shower Remodeling Dallas-Fort Worth | Apex Bath Remodeling Pros",
    h1: "Shower Remodeling in Dallas–Fort Worth Done Right — Without the Stress",
    sub: "Custom shower remodels and walk-in shower installs by a trusted local team with 50+ years of combined experience.",
    bullets: [
      "Custom Shower Designs Tailored to Your Home",
      "Walk-In Shower Installation & Replacement",
      FAST,
      FINANCING,
    ],
    formTitle: "Get Your Free Shower Estimate",
    projectType: "shower-remodel",
    reviewOrder: ["Carlos Jones", "Phillip Chapman", "kristi roberts", "Robert"],
    proof: { text: "He responded quickly and took care of my bathroom problem. STRONGLY recommend.", name: "Phillip Chapman" },
  },
  "walk-in-showers": {
    id: "walk-in-showers",
    title: "Walk-In Showers for Seniors & Aging in Place | Apex Bath Remodeling Pros",
    h1: "Safer Walk-In Showers for Aging in Place in Dallas–Fort Worth",
    sub: "Easier, safer bathrooms for you or your parents, from a patient, licensed local team that specializes in aging-in-place and mobility needs.",
    bullets: [
      "Low-Threshold Walk-In Showers",
      "Grab Bars Installed with Proper Wall Blocking",
      "Patient Crews Who Explain Every Step",
      FINANCING,
    ],
    formTitle: "Get Your Free Safety Shower Estimate",
    projectType: "walk-in-safety",
    reviewOrder: ["Frank Dowler", "Irene Romero", "Danion Moseby", "Clint Roberts"],
    proof: { text: "I feel good knowing that my mom is going to be safe.", name: "Frank Dowler" },
  },
};
