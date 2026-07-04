import React from "react";
import { Search, Heart, Sprout, ShieldCheck, Award, BookOpen, Recycle } from "lucide-react";

interface HeroProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onNavigateTab: (tabId: string) => void;
}

export default function Hero({
  searchQuery,
  setSearchQuery,
  onNavigateTab,
}: HeroProps) {
  const quickActions = [
    { id: "remedies", label: "Explore Remedies", icon: Heart, desc: "10 core home recipes", color: "bg-red-50 text-red-700 hover:bg-red-100/80 border-red-100" },
    { id: "plants", label: "Medicinal Flora", icon: Sprout, desc: "Grow native herbs", color: "bg-emerald-50 text-emerald-800 hover:bg-emerald-100/80 border-emerald-100" },
    { id: "sustainability", label: "Sustainability", icon: Recycle, desc: "IKS ecological principles", color: "bg-teal-50 text-teal-800 hover:bg-teal-100/80 border-teal-100" },
  ];

  const features = [
    {
      icon: Award,
      title: "Indian Knowledge Systems (IKS)",
      desc: "Based on traditional Ayurvedic and regional knowledge pathways that treat the body and biosphere as a unified system.",
    },
    {
      icon: ShieldCheck,
      title: "Safe and Chemical-Free",
      desc: "Promoting natural remedies that use fresh local herbs, roots, and household spices, reducing dependence on synthetic drugs.",
    },
    {
      icon: Recycle,
      title: "Ecologically Sustainable",
      desc: "Zero-waste preparations, native garden designs, and responsible wild-harvesting ethics to protect and heal the earth.",
    },
  ];

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-emerald-50/70 via-stone-50/50 to-transparent pt-12 pb-16">
      {/* Visual Ambient Background Shapes */}
      <div className="absolute top-0 right-0 -z-10 h-96 w-96 rounded-full bg-emerald-100/40 blur-3xl" />
      <div className="absolute bottom-10 left-0 -z-10 h-72 w-72 rounded-full bg-teal-100/30 blur-2xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Banner Tag */}
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100/80 text-emerald-800 border border-emerald-200/50 mb-6 tracking-wide">
          <Sprout className="h-3.5 w-3.5 text-emerald-700" />
          National Children's Science Congress (NCSC) • focal Theme 2026
        </span>

        {/* Major Heading */}
        <h1 className="max-w-4xl mx-auto text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-stone-900 tracking-tight leading-tight">
          Application of Indian Knowledge Systems for{" "}
          <span className="text-emerald-800 underline decoration-emerald-500/40 decoration-4 underline-offset-4">
            Sustainability
          </span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto mt-6 text-sm sm:text-base text-stone-600 leading-relaxed font-sans">
          A scientific prototype designed to preserve, promote, and validate traditional Indian home remedies, botanical science, first-aid, and circular garden practices.
        </p>

        {/* Search Bar Container */}
        <div className="max-w-xl mx-auto mt-10">
          <div className="relative group">
            <div className="absolute inset-0 bg-emerald-600/10 rounded-2xl blur-md group-focus-within:bg-emerald-600/20 transition-all duration-300" />
            <div className="relative flex items-center bg-white border border-stone-200 rounded-2xl shadow-sm overflow-hidden group-focus-within:border-emerald-600 transition-colors">
              <div className="pl-4.5 text-stone-400">
                <Search className="h-5 w-5 text-stone-400" />
              </div>
              <input
                type="text"
                placeholder="Search remedies, ingredients, or medicinal plants..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-3 pr-4 py-4 text-sm font-sans focus:outline-hidden text-stone-800 placeholder-stone-400"
                id="main-search-input"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="mr-3 px-2 py-1 text-xs font-semibold bg-stone-100 hover:bg-stone-200 text-stone-600 rounded-lg transition-colors"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
          <p className="text-[11px] text-stone-400 text-left mt-2.5 ml-1">
            🔍 Try searching <span className="font-semibold text-emerald-700 font-mono">Tulsi</span>, <span className="font-semibold text-emerald-700 font-mono">Cough</span>, <span className="font-semibold text-emerald-700 font-mono">Turmeric</span>, or <span className="font-semibold text-emerald-700 font-mono">Minor Burn</span>
          </p>
        </div>

        {/* Quick Navigation Panel */}
        <div className="mt-12">
          <h3 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-4">
            Quick Wisdom Nav
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.id}
                  onClick={() => onNavigateTab(action.id)}
                  className={`flex flex-col items-center p-4 rounded-2xl border text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-md cursor-pointer ${action.color}`}
                  id={`quick-nav-${action.id}`}
                >
                  <Icon className="h-6 w-6 mb-2" />
                  <span className="text-sm font-bold tracking-tight">{action.label}</span>
                  <span className="text-[10px] opacity-80 mt-0.5">{action.desc}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Three core Pillars (Bento Cards) */}
        <div className="mt-20 pt-12 border-t border-stone-200/60 text-left">
          <h3 className="text-center font-serif text-2xl md:text-3xl font-bold text-stone-900 mb-10">
            Core Pillars of NCSC IKS Health Science
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border border-stone-200/80 rounded-2xl p-6.5 shadow-xs hover:shadow-md transition-all duration-300"
                >
                  <div className="bg-emerald-50 h-11 w-11 rounded-xl flex items-center justify-center text-emerald-700 mb-4 shadow-xs">
                    <Icon className="h-5.5 w-5.5" />
                  </div>
                  <h4 className="text-base font-bold text-stone-900 tracking-tight mb-2">
                    {feat.title}
                  </h4>
                  <p className="text-stone-500 text-xs leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
