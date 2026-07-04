import React, { useState, useEffect } from "react";
import {
  Heart,
  Sprout,
  Leaf,
  ShieldAlert,
  Droplet,
  BookOpen,
  User as UserIcon,
  Search,
  Sparkles,
  Award,
  Recycle,
  CheckCircle2,
  Bookmark,
  ChevronRight,
  UserCheck,
  Languages,
  Calendar,
  PenSquare,
  Plus,
  Trash2,
  Clock,
  ExternalLink
} from "lucide-react";

import { Remedy, Plant, Ingredient, FirstAidTopic, SustainabilityInitiative, User } from "./types";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AuthModal from "./components/AuthModal";
import RemedyDetailModal from "./components/RemedyDetailModal";
import PlantDetailModal from "./components/PlantDetailModal";
import IngredientDetailModal from "./components/IngredientDetailModal";

// Multilingual translations dictionary
const translationDict: Record<string, Record<string, string>> = {
  en: {
    heroTitle: "Application of Indian Knowledge Systems for Sustainability",
    heroSubtitle: "Preserving and promoting traditional remedies, medicinal flora, and ecological science for health and well-being.",
    home: "Home",
    remedies: "Home Remedies",
    firstAid: "First Aid",
    plants: "Medicinal Plants",
    ingredients: "Ingredients",
    sustainability: "Sustainability",
    profile: "Profile",
    searchTitle: "Unified Search Results",
    noResults: "No matched items found. Try a different query.",
    remediesCount: "remedies",
    plantsCount: "botanical plants",
    ingredientsCount: "essential ingredients",
    sustainabilityTitle: "Sustainability Initiatives",
    firstAidTitle: "IKS First-Aid Interventions",
    milestoneTitle: "Scholar Milestones",
    notesTitle: "Scholar Field Notes",
    addNote: "Add Note",
    notePlaceholder: "Write your observations, herb growth tracking, or remedy preparation experiences here...",
    saveSuccess: "Observations Saved!",
    loginPrompt: "Please Sign In to track your sustainability milestones and save field notes."
  },
  hi: {
    heroTitle: "सतत विकास (सस्टेनेबिलिटी) के लिए भारतीय ज्ञान प्रणाली का अनुप्रयोग",
    heroSubtitle: "स्वास्थ्य और कल्याण के लिए पारंपरिक उपचारों, औषधीय वनस्पतियों और पारिस्थितिक विज्ञान का संरक्षण और संवर्धन।",
    home: "मुख्य पृष्ठ",
    remedies: "घरेलू उपचार",
    firstAid: "प्राथमिक चिकित्सा",
    plants: "औषधीय पौधे",
    ingredients: "सामग्री",
    sustainability: "सस्टेनेबिलिटी",
    profile: "प्रोफ़ाइल",
    searchTitle: "एकीकृत खोज परिणाम",
    noResults: "कोई परिणाम नहीं मिला। कृपया अन्य खोज शब्द का प्रयास करें।",
    remediesCount: "उपचार",
    plantsCount: "औषधीय पौधे",
    ingredientsCount: "आवश्यक सामग्री",
    sustainabilityTitle: "पर्यावरण अनुकूल पहल",
    firstAidTitle: "पारंपरिक प्राथमिक चिकित्सा",
    milestoneTitle: "स्कॉलर मील के पत्थर",
    notesTitle: "शोधकर्ता टिप्पणियां (फील्ड नोट्स)",
    addNote: "नोट जोड़ें",
    notePlaceholder: "अपनी टिप्पणियां, पौधों के बढ़ने की प्रगति या नुस्खा बनाने के अनुभव यहां लिखें...",
    saveSuccess: "टिप्पणियां सुरक्षित की गईं!",
    loginPrompt: "सस्टेनेबिलिटी मील के पत्थर और फील्ड नोट्स रिकॉर्ड करने के लिए कृपया साइन इन करें।"
  }
};

export default function App() {
  const [lang, setLang] = useState<"en" | "hi">("en");
  const [currentTab, setCurrentTab] = useState<string>("home");
  const [user, setUser] = useState<User | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Data sets
  const [remedies, setRemedies] = useState<Remedy[]>([]);
  const [plants, setPlants] = useState<Plant[]>([]);
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [firstAid, setFirstAid] = useState<FirstAidTopic[]>([]);
  const [sustainability, setSustainability] = useState<SustainabilityInitiative[]>([]);

  // Detailed Modal states
  const [selectedRemedy, setSelectedRemedy] = useState<Remedy | null>(null);
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);
  const [selectedIngredient, setSelectedIngredient] = useState<Ingredient | null>(null);

  // User Profile Scholar state (stored in LocalStorage)
  const [milestones, setMilestones] = useState<string[]>([]);
  const [fieldNotes, setFieldNotes] = useState<{ id: string; text: string; date: string }[]>([]);
  const [newNote, setNewNote] = useState("");

  const t = (key: string) => translationDict[lang][key] || key;

  // Load all JSON data from APIs
  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [remediesRes, plantsRes, ingredientsRes, firstAidRes, sustainabilityRes] = await Promise.all([
          fetch("/api/remedies"),
          fetch("/api/plants"),
          fetch("/api/ingredients"),
          fetch("/api/first_aid"),
          fetch("/api/sustainability")
        ]);

        if (remediesRes.ok) setRemedies(await remediesRes.json());
        if (plantsRes.ok) setPlants(await plantsRes.json());
        if (ingredientsRes.ok) setIngredients(await ingredientsRes.json());
        if (firstAidRes.ok) setFirstAid(await firstAidRes.json());
        if (sustainabilityRes.ok) setSustainability(await sustainabilityRes.json());
      } catch (err) {
        console.error("Failed to load full-stack IKS JSON resources:", err);
      }
    };
    fetchAll();

    // Load active session if any
    const savedUser = localStorage.getItem("ncsc_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    // Load user milestones/notes
    const savedMilestones = localStorage.getItem("ncsc_milestones");
    if (savedMilestones) setMilestones(JSON.parse(savedMilestones));

    const savedNotes = localStorage.getItem("ncsc_notes");
    if (savedNotes) setFieldNotes(JSON.parse(savedNotes));
  }, []);

  // Sync profile details with localstorage
  useEffect(() => {
    if (user) {
      localStorage.setItem("ncsc_milestones", JSON.stringify(milestones));
    }
  }, [milestones, user]);

  useEffect(() => {
    if (user) {
      localStorage.setItem("ncsc_notes", JSON.stringify(fieldNotes));
    }
  }, [fieldNotes, user]);

  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
    localStorage.setItem("ncsc_user", JSON.stringify(loggedInUser));
    setShowAuthModal(false);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("ncsc_user");
    localStorage.removeItem("ncsc_milestones");
    localStorage.removeItem("ncsc_notes");
    setMilestones([]);
    setFieldNotes([]);
    setCurrentTab("home");
  };

  // Switch modal helper to open related objects immediately
  const handleSelectPlantById = (plantId: string) => {
    const found = plants.find((p) => p.id === plantId);
    if (found) {
      setSelectedRemedy(null);
      setSelectedPlant(found);
    }
  };

  const handleSelectRemedyById = (remedyId: string) => {
    const found = remedies.find((r) => r.id === remedyId);
    if (found) {
      setSelectedIngredient(null);
      setSelectedRemedy(found);
    }
  };

  // Add notes logic
  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    const noteObj = {
      id: String(Date.now()),
      text: newNote.trim(),
      date: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      })
    };
    const updated = [noteObj, ...fieldNotes];
    setFieldNotes(updated);
    setNewNote("");
  };

  const handleDeleteNote = (id: string) => {
    setFieldNotes(fieldNotes.filter((n) => n.id !== id));
  };

  // Milestone check logic
  const toggleMilestone = (mId: string) => {
    if (milestones.includes(mId)) {
      setMilestones(milestones.filter((m) => m !== mId));
    } else {
      setMilestones([...milestones, mId]);
    }
  };

  // Unified Search Logic across Remedies, Plants, Ingredients
  const query = searchQuery.toLowerCase().trim();
  const matchedRemedies = remedies.filter(
    (r) =>
      r.title.toLowerCase().includes(query) ||
      r.problemTreated.toLowerCase().includes(query) ||
      r.description.toLowerCase().includes(query) ||
      r.ingredients.some((i) => i.toLowerCase().includes(query))
  );

  const matchedPlants = plants.filter(
    (p) =>
      p.englishName.toLowerCase().includes(query) ||
      p.scientificName.toLowerCase().includes(query) ||
      p.localName.toLowerCase().includes(query) ||
      p.medicinalUses.some((u) => u.toLowerCase().includes(query))
  );

  const matchedIngredients = ingredients.filter(
    (ing) =>
      ing.name.toLowerCase().includes(query) ||
      ing.description.toLowerCase().includes(query) ||
      ing.benefits.some((b) => b.toLowerCase().includes(query))
  );

  const hasSearch = searchQuery.length > 0;

  return (
    <div className="min-h-screen bg-[#fcfcf9] text-stone-800 flex flex-col font-sans selection:bg-emerald-100 antialiased">
      {/* Floating Multilingual & Sandbox info header */}
      <div className="bg-emerald-900 text-emerald-50 py-2.5 px-4 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-1.5 font-medium">
            <span className="bg-emerald-800 px-2 py-0.5 rounded font-mono text-[10px]">NCSC 2026</span>
            <span>Indian Knowledge Systems for Health & General Sustainability</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-emerald-300 hidden md:inline">Demo Mode • Active JSON Storage</span>
            {/* Multilingual Selector */}
            <div className="flex items-center gap-1 bg-emerald-800/80 px-2.5 py-1 rounded-lg border border-emerald-700/60">
              <Languages className="h-3.5 w-3.5 text-emerald-300" />
              <button
                onClick={() => setLang("en")}
                className={`px-1.5 py-0.5 rounded font-semibold text-[10px] transition-all ${
                  lang === "en" ? "bg-emerald-600 text-white" : "text-emerald-300 hover:text-white"
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang("hi")}
                className={`px-1.5 py-0.5 rounded font-semibold text-[10px] transition-all ${
                  lang === "hi" ? "bg-emerald-600 text-white" : "text-emerald-300 hover:text-white"
                }`}
              >
                हिन्दी
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation bar */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={(tab) => {
          setCurrentTab(tab);
          // Auto-clear search when clicking other tabs explicitly
          if (tab !== "home") setSearchQuery("");
        }}
        user={user}
        onLoginClick={() => setShowAuthModal(true)}
        onLogout={handleLogout}
      />

      {/* Hero section on Home Tab when there's no active search */}
      {currentTab === "home" && !hasSearch && (
        <Hero
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onNavigateTab={setCurrentTab}
        />
      )}

      {/* Unified Search View triggered whenever query is active */}
      {hasSearch && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full animate-fadeIn">
          <div className="flex items-center justify-between mb-8 border-b border-stone-200 pb-4">
            <div>
              <h2 className="text-2xl font-serif font-bold text-stone-900 flex items-center gap-2">
                <Search className="h-6 w-6 text-emerald-700" />
                {t("searchTitle")}
              </h2>
              <p className="text-xs text-stone-500 mt-1">
                Found results matching <strong className="text-stone-800">"{searchQuery}"</strong>
              </p>
            </div>
            <button
              onClick={() => setSearchQuery("")}
              className="bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold px-4 py-2 rounded-xl transition-all"
            >
              Back to Home
            </button>
          </div>

          {matchedRemedies.length === 0 && matchedPlants.length === 0 && matchedIngredients.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-stone-200 max-w-xl mx-auto p-8 shadow-xs">
              <Search className="h-12 w-12 text-stone-300 mx-auto mb-4" />
              <p className="text-stone-600 font-medium text-sm">{t("noResults")}</p>
            </div>
          ) : (
            <div className="space-y-12">
              {/* Remedies Match Section */}
              {matchedRemedies.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Heart className="h-4 w-4 text-emerald-600" />
                    {t("remedies")} ({matchedRemedies.length})
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {matchedRemedies.map((rem) => (
                      <div
                        key={rem.id}
                        onClick={() => setSelectedRemedy(rem)}
                        className="bg-white border border-stone-200/80 rounded-2xl p-5 hover:shadow-md transition-all duration-300 cursor-pointer group"
                      >
                        <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                          {rem.problemTreated}
                        </span>
                        <h4 className="text-base font-serif font-bold text-stone-950 mt-3 group-hover:text-emerald-800 transition-colors">
                          {rem.title}
                        </h4>
                        <p className="text-stone-500 text-xs line-clamp-2 mt-2 leading-relaxed">
                          {rem.description}
                        </p>
                        <div className="flex items-center justify-between mt-4 pt-3.5 border-t border-stone-100 text-[11px] text-stone-400 font-semibold group-hover:text-emerald-700 transition-colors">
                          <span>View recipe preparation</span>
                          <ChevronRight className="h-3.5 w-3.5 transform group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Medicinal Plants Match Section */}
              {matchedPlants.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Sprout className="h-4 w-4 text-emerald-600" />
                    {t("plants")} ({matchedPlants.length})
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {matchedPlants.map((plant) => (
                      <div
                        key={plant.id}
                        onClick={() => setSelectedPlant(plant)}
                        className="bg-white border border-stone-200/80 rounded-2xl overflow-hidden hover:shadow-md transition-all duration-300 cursor-pointer flex group"
                      >
                        <div className="w-24 h-full bg-stone-100 flex-none relative">
                          <img
                            src={plant.imageUrl}
                            alt={plant.englishName}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-4 flex flex-col justify-between">
                          <div>
                            <span className="text-[9px] font-mono font-bold text-stone-400 block uppercase">
                              {plant.scientificName}
                            </span>
                            <h4 className="text-sm font-bold text-stone-950 group-hover:text-emerald-800 transition-colors mt-0.5">
                              {plant.englishName}
                            </h4>
                            <p className="text-stone-500 text-[10px] mt-1 line-clamp-1 italic">
                              Traditional: {plant.localName}
                            </p>
                          </div>
                          <span className="text-[10px] text-emerald-700 font-semibold mt-2 inline-flex items-center gap-0.5">
                            Specs & Growth tips →
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Ingredients Match Section */}
              {matchedIngredients.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Droplet className="h-4 w-4 text-emerald-600" />
                    {t("ingredients")} ({matchedIngredients.length})
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {matchedIngredients.map((ing) => (
                      <div
                        key={ing.id}
                        onClick={() => setSelectedIngredient(ing)}
                        className="bg-white border border-stone-200/80 rounded-2xl p-5 hover:shadow-md transition-all duration-300 cursor-pointer group"
                      >
                        <h4 className="text-sm font-bold text-stone-950 group-hover:text-emerald-800 transition-colors">
                          {ing.name}
                        </h4>
                        <p className="text-stone-500 text-xs line-clamp-2 mt-1.5 leading-normal">
                          {ing.description}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1">
                          {ing.benefits.slice(0, 2).map((b, idx) => (
                            <span
                              key={idx}
                              className="text-[9px] bg-stone-50 text-stone-500 border border-stone-200/50 px-2 py-0.5 rounded"
                            >
                              ✓ {b}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Main Page Content rendered when no search is active */}
      {!hasSearch && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 w-full animate-fadeIn">
          {/* TAB 1: HOME (renders Core Intro and summary highlights if active) */}
          {currentTab === "home" && (
            <div className="space-y-16">
              {/* Highlight section: Top Remedies of the week */}
              <div>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-stone-200/80 pb-4 mb-8">
                  <div>
                    <h2 className="text-2xl font-serif font-semibold text-stone-900 tracking-tight">
                      Traditional Remedies of Indian Household Flora
                    </h2>
                    <p className="text-xs text-stone-500 mt-1">
                      10 comprehensive, scientifically aligned recipes for family wellness.
                    </p>
                  </div>
                  <button
                    onClick={() => setCurrentTab("remedies")}
                    className="text-emerald-800 hover:text-emerald-950 font-bold text-xs flex items-center gap-1 group bg-emerald-50 px-3.5 py-2 rounded-xl border border-emerald-100"
                  >
                    View All Remedies
                    <ChevronRight className="h-4 w-4 transform group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {remedies.slice(0, 3).map((rem) => (
                    <div
                      key={rem.id}
                      onClick={() => setSelectedRemedy(rem)}
                      className="bg-white border border-stone-200/80 rounded-2xl p-6 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <span className="text-[10px] font-mono font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100/50">
                            {rem.problemTreated}
                          </span>
                        </div>
                        <h3 className="text-lg font-serif font-bold text-stone-950 mt-4 group-hover:text-emerald-800 transition-colors leading-snug">
                          {rem.title}
                        </h3>
                        <p className="text-stone-500 text-xs leading-relaxed mt-2.5 line-clamp-3">
                          {rem.description}
                        </p>
                      </div>
                      <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between text-xs text-stone-400 group-hover:text-emerald-800 font-semibold transition-colors">
                        <span>Check formulation method</span>
                        <ChevronRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Grid bento detailing Native Plants & Organic Gardening */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                <div className="lg:col-span-7 bg-emerald-900 text-emerald-50 p-8 md:p-10 rounded-3xl relative overflow-hidden flex flex-col justify-between shadow-md">
                  <div className="absolute right-0 top-0 opacity-10 translate-y-4 translate-x-4">
                    <Sprout className="h-64 w-64" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-emerald-300 font-bold uppercase">
                      Green Initiative
                    </span>
                    <h2 className="text-2xl md:text-3.5xl font-serif font-bold mt-2 leading-tight">
                      Sustainably Growing Your Own Traditional Herbs
                    </h2>
                    <p className="text-emerald-100/80 text-xs md:text-sm mt-4 leading-relaxed font-sans max-w-lg">
                      By cultivating essential species like Tulsi, Mint, and Aloe Vera at home, you secure clean ingredients and reduce packaging waste. Learn organic soils, watering protocols, and ethical leaf harvesting.
                    </p>
                  </div>
                  <button
                    onClick={() => setCurrentTab("plants")}
                    className="mt-8 self-start bg-white text-emerald-900 hover:bg-emerald-50 text-xs font-bold px-5 py-3 rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer"
                  >
                    View 10 Medicinal Plants
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="lg:col-span-5 bg-white border border-stone-200 p-8 rounded-3xl flex flex-col justify-between shadow-xs">
                  <div>
                    <div className="bg-orange-50 h-10 w-10 rounded-xl flex items-center justify-center text-orange-700 mb-4 shadow-xs">
                      <ShieldAlert className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-stone-950">
                      Emergency First Aid Interventions
                    </h3>
                    <p className="text-stone-500 text-xs leading-relaxed mt-2.5">
                      Explore five high-priority household emergencies — including minor burns, nosebleeds, and sprains — paired with natural Ayurvedic styptics, cooling clay vapors, and poultices.
                    </p>
                  </div>
                  <button
                    onClick={() => setCurrentTab("first-aid")}
                    className="mt-6 self-start bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold px-4.5 py-3 rounded-xl transition-all flex items-center gap-2 cursor-pointer"
                  >
                    Go to IKS First Aid
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: HOME REMEDIES */}
          {currentTab === "remedies" && (
            <div>
              <div className="text-center max-w-3xl mx-auto mb-12">
                <h2 className="text-3xl font-serif font-bold text-stone-900">
                  Ayurvedic Home Remedies Database
                </h2>
                <p className="text-sm text-stone-500 mt-2.5">
                  10 detailed home formulations mapped with precise ingredient metrics, botanical science links, preparation steps, and health safety boundaries.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {remedies.map((rem) => (
                  <div
                    key={rem.id}
                    onClick={() => setSelectedRemedy(rem)}
                    className="bg-white border border-stone-200 rounded-2xl p-6.5 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
                  >
                    <div>
                      <span className="inline-block text-[10px] font-mono font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100/50 mb-3.5">
                        {rem.problemTreated}
                      </span>
                      <h3 className="text-lg font-serif font-bold text-stone-950 group-hover:text-emerald-800 transition-colors leading-snug">
                        {rem.title}
                      </h3>
                      <p className="text-stone-500 text-xs leading-relaxed mt-3 line-clamp-3">
                        {rem.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between text-xs text-stone-400 group-hover:text-emerald-800 font-semibold transition-colors">
                      <span>Check formulation method</span>
                      <ChevronRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: FIRST AID */}
          {currentTab === "first-aid" && (
            <div>
              <div className="text-center max-w-3xl mx-auto mb-12">
                <h2 className="text-3xl font-serif font-bold text-stone-900">
                  {t("firstAidTitle")}
                </h2>
                <p className="text-sm text-stone-500 mt-2.5">
                  Prompt botanical interventions for 5 common emergency situations. Note: These are intended for immediate, minor household relief. Always seek professional emergency aid for severe cases.
                </p>
              </div>

              <div className="space-y-8 max-w-4xl mx-auto">
                {firstAid.map((topic) => (
                  <div
                    key={topic.id}
                    className="bg-white border border-stone-200 rounded-3xl p-6 md:p-8 shadow-xs hover:shadow-md transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                  >
                    {/* Topic Header & Desc */}
                    <div className="lg:col-span-5 space-y-3">
                      <span className="bg-red-50 text-red-700 text-[10px] font-mono font-bold px-2.5 py-1 rounded-md border border-red-100 uppercase">
                        Emergency Relief
                      </span>
                      <h3 className="text-xl font-serif font-bold text-stone-950">
                        {topic.topic}
                      </h3>
                      <p className="text-stone-500 text-xs leading-relaxed">
                        {topic.description}
                      </p>

                      <div className="bg-stone-50 border border-stone-200/50 p-4 rounded-xl space-y-2 text-xs">
                        <span className="font-bold text-stone-700 block">Precautions:</span>
                        <ul className="space-y-1 list-disc pl-4 text-stone-500 text-[11px]">
                          {topic.precautions.map((prec, idx) => (
                            <li key={idx}>{prec}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Steps & Remedies */}
                    <div className="lg:col-span-7 space-y-5 lg:pl-6 lg:border-l lg:border-stone-100">
                      <div>
                        <h4 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2.5">
                          Standard Response Protocol
                        </h4>
                        <ol className="space-y-2 text-xs text-stone-600">
                          {topic.steps.map((step, idx) => (
                            <li key={idx} className="flex gap-2">
                              <span className="font-bold text-emerald-700">{idx + 1}.</span>
                              <span className="leading-relaxed">{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>

                      <div className="border-t border-stone-100 pt-4">
                        <h4 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2.5">
                          Traditional IKS Remedies
                        </h4>
                        <div className="space-y-3">
                          {topic.remedies.map((rem, idx) => (
                            <div key={idx} className="bg-emerald-50/35 border border-emerald-100/50 p-3 rounded-xl">
                              <span className="text-xs font-bold text-emerald-900 block">
                                🌱 {rem.title}
                              </span>
                              <span className="text-[11px] text-stone-500 leading-normal mt-1 block">
                                {rem.description}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: MEDICINAL PLANTS */}
          {currentTab === "plants" && (
            <div>
              <div className="text-center max-w-3xl mx-auto mb-12">
                <h2 className="text-3xl font-serif font-bold text-stone-900">
                  Medicinal Plants Directory
                </h2>
                <p className="text-sm text-stone-500 mt-2.5">
                  Explore 10 crucial Indian plants, their therapeutic classifications, parts used, container planting guidelines, and bio-diverse gardening notes.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {plants.map((plant) => (
                  <div
                    key={plant.id}
                    onClick={() => setSelectedPlant(plant)}
                    className="bg-white border border-stone-200 rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 cursor-pointer group flex flex-col"
                  >
                    <div className="h-44 w-full bg-stone-100 relative">
                      <img
                        src={plant.imageUrl}
                        alt={plant.englishName}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="bg-white/90 backdrop-blur-xs text-stone-700 text-[10px] font-mono font-bold px-2 py-1 rounded shadow-xs">
                          {plant.scientificName}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-lg font-serif font-bold text-stone-950 group-hover:text-emerald-800 transition-colors">
                          {plant.englishName}
                        </h3>
                        <p className="text-stone-400 text-xs italic mt-0.5">
                          Local Name: {plant.localName}
                        </p>
                        <p className="text-stone-500 text-xs mt-3 line-clamp-2 leading-relaxed">
                          Used in treating various disorders. Propagates beautifully via {plant.partsUsed[0].toLowerCase()} and seeds.
                        </p>
                      </div>

                      <div className="mt-5 pt-3.5 border-t border-stone-100 flex items-center justify-between text-[11px] font-semibold text-stone-400 group-hover:text-emerald-700 transition-colors">
                        <span>Check specs & growing tips</span>
                        <ChevronRight className="h-3.5 w-3.5 transform group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: INGREDIENTS */}
          {currentTab === "ingredients" && (
            <div>
              <div className="text-center max-w-3xl mx-auto mb-12">
                <h2 className="text-3xl font-serif font-bold text-stone-900">
                  Essential Ingredients Database
                </h2>
                <p className="text-sm text-stone-500 mt-2.5">
                  Every essential household ingredient, spice, and oil defined with therapeutic benefits, airtight preservation instructions, and clinical substitutions.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ingredients.map((ing) => (
                  <div
                    key={ing.id}
                    onClick={() => setSelectedIngredient(ing)}
                    className="bg-white border border-stone-200 rounded-2xl p-6 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
                  >
                    <div>
                      <h3 className="text-base font-bold text-stone-950 group-hover:text-emerald-800 transition-colors flex items-center gap-1.5">
                        <Droplet className="h-4.5 w-4.5 text-emerald-600" />
                        {ing.name}
                      </h3>
                      <p className="text-stone-500 text-xs leading-relaxed mt-2.5 line-clamp-3">
                        {ing.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1">
                        {ing.benefits.slice(0, 2).map((benefit, idx) => (
                          <span
                            key={idx}
                            className="bg-emerald-50/50 text-emerald-900 text-[10px] px-2 py-0.5 rounded border border-emerald-100/50"
                          >
                            ✓ {benefit}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 pt-3 border-t border-stone-100 text-[11px] text-stone-400 group-hover:text-emerald-800 font-semibold flex items-center justify-between transition-colors">
                      <span>View storage & alternatives</span>
                      <ChevronRight className="h-3.5 w-3.5 transform group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: SUSTAINABILITY */}
          {currentTab === "sustainability" && (
            <div>
              <div className="text-center max-w-3xl mx-auto mb-12">
                <h2 className="text-3xl font-serif font-bold text-stone-900">
                  {t("sustainabilityTitle")}
                </h2>
                <p className="text-sm text-stone-500 mt-2.5">
                  4 vital local initiatives under the focal theme of Indian Knowledge Systems for biodiversity conservation, zero-mile medicinal farming, and organic recycling.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {sustainability.map((init) => (
                  <div
                    key={init.id}
                    className="bg-white border border-stone-200 rounded-3xl p-6 md:p-8 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="bg-emerald-50 text-emerald-700 h-12 w-12 rounded-2xl flex items-center justify-center mb-5 shadow-xs">
                        <Recycle className="h-6 w-6" />
                      </div>
                      <h3 className="text-xl font-serif font-bold text-stone-950">
                        {init.title}
                      </h3>
                      <p className="text-stone-500 text-xs leading-relaxed mt-3">
                        {init.description}
                      </p>

                      <div className="mt-5 space-y-2">
                        <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider block">
                          Execution Steps:
                        </span>
                        <ol className="space-y-2.5">
                          {init.steps.map((step, idx) => (
                            <li key={idx} className="flex gap-2 text-xs text-stone-600">
                              <span className="text-emerald-700 font-bold">{idx + 1}.</span>
                              <span className="leading-relaxed">{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>

                    <div className="mt-6 pt-5 border-t border-stone-100">
                      <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider block mb-2.5">
                        Ecological Benefits:
                      </span>
                      <div className="grid grid-cols-1 gap-2">
                        {init.benefits.map((benefit, idx) => (
                          <div
                            key={idx}
                            className="bg-emerald-50/30 border border-emerald-100/40 p-2 rounded-xl flex items-center gap-2"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 flex-none" />
                            <span className="text-stone-600 text-[11px] leading-snug">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: SCHOLAR PROFILE & FIELD LAB */}
          {currentTab === "profile" && (
            <div className="max-w-4xl mx-auto space-y-8">
              {/* Scholar Header */}
              <div className="bg-emerald-800 text-emerald-50 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-md">
                <div className="flex items-center gap-4.5">
                  <div className="bg-emerald-600 h-16 w-16 rounded-2xl flex items-center justify-center font-serif text-3xl font-bold border-2 border-emerald-500">
                    {user ? user.name.charAt(0).toUpperCase() : "?"}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-emerald-300 font-bold uppercase block">
                      Active Scholar Account
                    </span>
                    <h2 className="text-xl md:text-2xl font-serif font-bold mt-0.5">
                      {user ? user.name : "NCSC Scholar"}
                    </h2>
                    <p className="text-emerald-200/80 text-xs mt-1">
                      Email: {user ? user.email : "guest@ncsc.org.in"} • Scholar ID: {user ? user.id : "N/A"}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <span className="bg-emerald-700 px-3.5 py-1.5 rounded-xl border border-emerald-600 text-xs font-semibold">
                    ⭐ Level: IKS Pioneer
                  </span>
                </div>
              </div>

              {user ? (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                  {/* Milestones checklists */}
                  <div className="md:col-span-5 bg-white border border-stone-200 rounded-3xl p-6 space-y-4.5 shadow-xs">
                    <div>
                      <h3 className="text-base font-serif font-bold text-stone-950 flex items-center gap-1.5">
                        <Bookmark className="h-5 w-5 text-emerald-700" />
                        {t("milestoneTitle")}
                      </h3>
                      <p className="text-[11px] text-stone-400 mt-0.5">
                        Record the traditional, sustainable habits you have successfully applied.
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      {[
                        { id: "grow_tulsi", label: "Established a Holy Basil (Tulsi) container garden." },
                        { id: "made_kadha", label: "Successfully prepared a warm Tulsi Ginger Kadha." },
                        { id: "made_compost", label: "Set up a kitchen waste organic herbal compost bin." },
                        { id: "used_clove", label: "Applied whole clove/oil for localized toothache." },
                        { id: "harvest_leaves", label: "Applied 30% selective pruning rules during herb harvest." }
                      ].map((item) => {
                        const isChecked = milestones.includes(item.id);
                        return (
                          <button
                            key={item.id}
                            onClick={() => toggleMilestone(item.id)}
                            className={`w-full flex items-start gap-3 p-3 rounded-xl border text-left text-xs transition-colors cursor-pointer ${
                              isChecked
                                ? "bg-emerald-50/50 border-emerald-300 text-emerald-950"
                                : "bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              readOnly
                              className="mt-0.5 rounded border-stone-300 text-emerald-700 focus:ring-emerald-500 h-3.5 w-3.5 flex-none cursor-pointer"
                            />
                            <span className="leading-normal">{item.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Notes & Journal observations */}
                  <div className="md:col-span-7 bg-white border border-stone-200 rounded-3xl p-6 space-y-6 shadow-xs">
                    <div>
                      <h3 className="text-base font-serif font-bold text-stone-950 flex items-center gap-1.5">
                        <PenSquare className="h-5 w-5 text-emerald-700" />
                        {t("notesTitle")}
                      </h3>
                      <p className="text-[11px] text-stone-400 mt-0.5">
                        Document herb grow logs, preparation outcomes, and localized study parameters.
                      </p>
                    </div>

                    <form onSubmit={handleAddNote} className="space-y-3">
                      <textarea
                        required
                        value={newNote}
                        onChange={(e) => setNewNote(e.target.value)}
                        placeholder={t("notePlaceholder")}
                        className="w-full p-4 bg-stone-50 border border-stone-200 rounded-2xl text-xs focus:outline-hidden focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition-colors h-24 placeholder-stone-400 leading-relaxed"
                      />
                      <button
                        type="submit"
                        className="flex items-center gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-medium text-xs px-4 py-2.5 rounded-xl shadow-xs hover:shadow-md transition-all cursor-pointer ml-auto"
                      >
                        <Plus className="h-4 w-4" />
                        {t("addNote")}
                      </button>
                    </form>

                    <div className="border-t border-stone-100 pt-5 space-y-4">
                      {fieldNotes.length === 0 ? (
                        <p className="text-stone-400 text-xs italic text-center py-6">
                          No observations recorded yet. Type above to log your first field research entry.
                        </p>
                      ) : (
                        <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                          {fieldNotes.map((note) => (
                            <div key={note.id} className="bg-stone-50/60 border border-stone-100 p-4 rounded-xl relative group">
                              <button
                                onClick={() => handleDeleteNote(note.id)}
                                className="absolute top-3.5 right-3.5 text-stone-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all p-1 hover:bg-red-50 rounded"
                                title="Delete Log"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                              <div className="flex items-center gap-1 text-[10px] text-stone-400 font-semibold font-mono mb-1.5">
                                <Clock className="h-3 w-3 text-emerald-600" />
                                {note.date}
                              </div>
                              <p className="text-stone-600 text-xs leading-relaxed whitespace-pre-wrap pr-4">
                                {note.text}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white border border-stone-200 rounded-3xl p-8 text-center max-w-md mx-auto shadow-xs">
                  <UserCheck className="h-10 w-10 text-stone-300 mx-auto mb-3" />
                  <p className="text-stone-600 text-xs leading-relaxed">
                    {t("loginPrompt")}
                  </p>
                  <button
                    onClick={() => setShowAuthModal(true)}
                    className="mt-4 bg-emerald-700 hover:bg-emerald-800 text-white font-medium text-xs px-5 py-2.5 rounded-xl shadow-sm hover:shadow-md transition-all"
                  >
                    Sign In Now
                  </button>
                </div>
              )}
            </div>
          )}
        </main>
      )}

      {/* FOOTER */}
      <footer className="bg-stone-900 text-stone-100 border-t border-stone-800 mt-20 flex-none font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center border-b border-stone-800 pb-8">
            <div>
              <div className="flex items-center gap-2 text-white font-serif font-bold text-lg mb-2">
                <Leaf className="h-5 w-5 text-emerald-400" />
                <span>NCSC IKS Remedies Portal</span>
              </div>
              <p className="text-stone-400 text-xs max-w-md leading-relaxed">
                Empowering children and scholars to explore, preserve, and scientifically document Indian traditional remedies, biodiversity, and circular household ecology.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-end gap-3 text-xs text-stone-400 font-mono">
              <span>Focal Theme: IKS for Sustainability</span>
              <span className="hidden sm:inline">•</span>
              <span>Project Level: Prototype v1.0</span>
            </div>
          </div>
          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-stone-500">
            <p>
              © 2026 National Children's Science Congress (NCSC). All rights reserved. Sourced from authentic classical texts (Ayurveda, Charaka Samhita, Sushruta Samhita) and local folk wellness.
            </p>
            <p className="text-emerald-400/80 font-semibold flex items-center gap-1">
              <span>Hosted via Render</span>
              <ExternalLink className="h-3 w-3" />
            </p>
          </div>
        </div>
      </footer>

      {/* Modals & Dialogs */}
      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onSuccess={handleLoginSuccess}
        />
      )}

      {selectedRemedy && (
        <RemedyDetailModal
          remedy={selectedRemedy}
          onClose={() => setSelectedRemedy(null)}
          onSelectPlant={handleSelectPlantById}
        />
      )}

      {selectedPlant && (
        <PlantDetailModal
          plant={selectedPlant}
          onClose={() => setSelectedPlant(null)}
        />
      )}

      {selectedIngredient && (
        <IngredientDetailModal
          ingredient={selectedIngredient}
          onClose={() => setSelectedIngredient(null)}
          onSelectRemedy={handleSelectRemedyById}
        />
      )}
    </div>
  );
}
