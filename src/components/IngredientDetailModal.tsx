import React from "react";
import { X, Droplet, Shield, Archive, RefreshCw, Layers } from "lucide-react";
import { Ingredient } from "../types";

interface IngredientDetailModalProps {
  ingredient: Ingredient;
  onClose: () => void;
  onSelectRemedy: (remedyId: string) => void;
}

export default function IngredientDetailModal({
  ingredient,
  onClose,
  onSelectRemedy,
}: IngredientDetailModalProps) {
  // Helper to map remedy titles to IDs for interactive clicking
  const getRemedyIdFromTitle = (title: string): string => {
    // E.g., "Golden Turmeric Milk for Cough & Throat" -> "golden_milk"
    const lookup: Record<string, string> = {
      "Golden Turmeric Milk for Cough & Throat": "golden_milk",
      "Golden Turmeric Milk (Haldi Doodh)": "golden_milk",
      "Tulsi Ginger Infusion for Cold": "tulsi_ginger_kadha",
      "Tulsi Ginger Decoction (Kadha)": "tulsi_ginger_kadha",
      "Ajwain-Ginger Decoction for Indigestion": "ajwain_digestive",
      "Ajwain-Ginger Water for Indigestion": "ajwain_digestive",
      "Cooling Aloe Vera Gel for Minor Burns": "aloe_cooling_gel",
      "Cooling Aloe Vera Burn Balm": "aloe_cooling_gel",
      "Soothing Neem Bath for Rashes & Itching": "neem_skin_bath",
      "Purifying Neem Bath": "neem_skin_bath",
      "Direct Clove Application for Toothache": "clove_tooth_cure",
      "Direct Clove Remedy for Toothache": "clove_tooth_cure",
      "Amla-Honey Rejuvenator for Immunity": "amla_honey_tonic",
      "Immunity Boosting Amla Tonic": "amla_honey_tonic",
      "Sore Throat Honey Ginger Glaze": "throat_glaze",
      "Sore Throat Honey-Ginger Glaze": "throat_glaze",
      "Garlic-Mustard Oil Rub for Joint Stiffness": "garlic_pain_oil",
      "Warming Garlic Joint Oil": "garlic_pain_oil",
      "Mint-Fennel Infusion for Acidity": "mint_cool_tea",
      "Cooling Mint & Fennel Infusion": "mint_cool_tea",
    };
    return lookup[title] || "";
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-xl bg-white rounded-3xl border border-stone-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Decorative Top Border */}
        <div className="h-2 bg-gradient-to-r from-teal-600 to-emerald-600" />

        {/* Header */}
        <div className="p-6 border-b border-stone-100 flex justify-between items-start">
          <div className="flex-1 pr-6">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-teal-50 text-teal-800 border border-teal-100 mb-2">
              <Droplet className="h-3 w-3" />
              Primary Remedy Component
            </span>
            <h2 className="text-2xl font-serif font-bold text-stone-900">
              {ingredient.name}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-full transition-colors"
            id="close-ingredient-modal"
          >
            <X className="h-5.5 w-5.5" />
          </button>
        </div>

        {/* Content - Scrollable */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-stone-700 text-sm">
          {/* Description */}
          <div>
            <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">
              Description
            </h3>
            <p className="text-stone-600 leading-relaxed bg-stone-50 p-4 rounded-xl border border-stone-200/30">
              {ingredient.description}
            </p>
          </div>

          {/* Benefits */}
          <div>
            <h3 className="text-stone-800 font-semibold mb-2.5 flex items-center gap-1.5">
              <Shield className="h-4 w-4 text-emerald-600" />
              Nutritional & Healing Benefits
            </h3>
            <ul className="space-y-2">
              {ingredient.benefits.map((benefit, idx) => (
                <li
                  key={idx}
                  className="bg-emerald-50/20 border border-emerald-100/30 p-3 rounded-xl flex items-start gap-2.5"
                >
                  <span className="text-emerald-700 font-bold mt-0.5">✓</span>
                  <span className="text-stone-700 text-xs leading-relaxed">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Storage & Alternatives (Two Columns) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Storage */}
            <div className="bg-stone-50 border border-stone-200/50 p-5 rounded-2xl flex flex-col">
              <h4 className="text-stone-800 font-bold mb-2.5 flex items-center gap-1.5 text-xs uppercase tracking-wider text-stone-500">
                <Archive className="h-4 w-4 text-stone-400" />
                Sustainable Storage
              </h4>
              <p className="text-stone-600 text-xs leading-relaxed flex-1">
                {ingredient.storage}
              </p>
            </div>

            {/* Alternatives */}
            <div className="bg-emerald-50/30 border border-emerald-100/40 p-5 rounded-2xl flex flex-col">
              <h4 className="text-emerald-900 font-bold mb-2.5 flex items-center gap-1.5 text-xs uppercase tracking-wider text-emerald-800">
                <RefreshCw className="h-4 w-4 text-emerald-700" />
                Green Alternatives
              </h4>
              <ul className="space-y-1.5 flex-1">
                {ingredient.alternativeIngredients.map((alt, idx) => (
                  <li key={idx} className="text-xs text-stone-700 flex items-center gap-1.5">
                    <span className="text-emerald-600 font-bold">•</span>
                    <span>{alt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Used In Remedies */}
          <div>
            <h3 className="text-stone-800 font-semibold mb-2.5 flex items-center gap-1.5">
              <Layers className="h-4 w-4 text-emerald-600" />
              Utilized In Remedies
            </h3>
            <div className="flex flex-wrap gap-2">
              {ingredient.usedIn.map((remName, idx) => {
                const remId = getRemedyIdFromTitle(remName);
                if (remId) {
                  return (
                    <button
                      key={idx}
                      onClick={() => onSelectRemedy(remId)}
                      className="bg-teal-50 hover:bg-teal-100 text-teal-800 text-xs font-semibold px-3 py-2 rounded-xl border border-teal-100 shadow-xs transition-colors text-left"
                    >
                      🍯 {remName}
                    </button>
                  );
                } else {
                  return (
                    <span
                      key={idx}
                      className="bg-stone-100 text-stone-600 text-xs px-3 py-2 rounded-xl border border-stone-200"
                    >
                      🍯 {remName}
                    </span>
                  );
                }
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
