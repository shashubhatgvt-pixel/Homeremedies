import React from "react";
import { X, Heart, ShieldAlert, Sparkles, BookOpen, Flame, Compass } from "lucide-react";
import { Remedy } from "../types";

interface RemedyDetailModalProps {
  remedy: Remedy;
  onClose: () => void;
  onSelectPlant: (plantId: string) => void;
}

export default function RemedyDetailModal({
  remedy,
  onClose,
  onSelectPlant,
}: RemedyDetailModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl border border-stone-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Decorative Top Bar */}
        <div className="h-2 bg-gradient-to-r from-emerald-600 to-teal-600" />

        {/* Header */}
        <div className="p-6 border-b border-stone-100 flex justify-between items-start">
          <div className="flex-1 pr-6">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-100 mb-2">
              <Heart className="h-3 w-3" />
              Target: {remedy.problemTreated}
            </span>
            <h2 className="text-2xl font-serif font-bold text-stone-900 leading-tight">
              {remedy.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-full transition-colors"
            id="close-remedy-modal"
          >
            <X className="h-5.5 w-5.5" />
          </button>
        </div>

        {/* Content - Scrollable */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-stone-700 text-sm">
          {/* Description */}
          <div>
            <h3 className="text-stone-800 font-semibold mb-1.5 flex items-center gap-1.5">
              <Compass className="h-4 w-4 text-emerald-600" />
              Traditional Description
            </h3>
            <p className="text-stone-600 leading-relaxed italic bg-stone-50 p-4 rounded-2xl border border-stone-100">
              "{remedy.description}"
            </p>
          </div>

          {/* Grid for Ingredients & Alternatives */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Ingredients */}
            <div className="bg-emerald-50/40 border border-emerald-100/60 p-5 rounded-2xl">
              <h4 className="text-emerald-900 font-bold mb-3 flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-emerald-700" />
                Required Ingredients
              </h4>
              <ul className="space-y-2">
                {remedy.ingredients.map((ing, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-stone-700">
                    <span className="text-emerald-700 font-bold mt-0.5">•</span>
                    <span>{ing}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Alternatives */}
            <div className="bg-stone-50 border border-stone-200/60 p-5 rounded-2xl">
              <h4 className="text-stone-800 font-bold mb-3 flex items-center gap-1.5">
                <BookOpen className="h-4 w-4 text-stone-500" />
                Alternative / Eco-Substitutes
              </h4>
              <ul className="space-y-2">
                {remedy.alternativeIngredients.map((alt, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-stone-600">
                    <span className="text-stone-400 font-bold mt-0.5">•</span>
                    <span>{alt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Preparation Method */}
          <div>
            <h3 className="text-stone-800 font-semibold mb-3 flex items-center gap-1.5">
              <Flame className="h-4 w-4 text-emerald-600" />
              Preparation & Application Method
            </h3>
            <ol className="space-y-3.5 pl-1">
              {remedy.preparation.map((step, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="flex-none bg-emerald-100 text-emerald-800 h-6 w-6 rounded-full flex items-center justify-center font-bold text-xs">
                    {idx + 1}
                  </span>
                  <span className="text-stone-600 leading-relaxed mt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Benefits */}
          <div>
            <h3 className="text-stone-800 font-semibold mb-2.5">Key Health Benefits</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {remedy.benefits.map((benefit, idx) => (
                <div
                  key={idx}
                  className="bg-stone-50 border border-stone-200/50 p-3 rounded-xl flex items-start gap-2.5"
                >
                  <span className="text-emerald-600 font-bold text-lg leading-none mt-0.5">✓</span>
                  <span className="text-stone-600 text-xs leading-normal">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Precautions */}
          <div className="bg-amber-50/70 border border-amber-200/60 p-5 rounded-2xl">
            <h3 className="text-amber-900 font-bold mb-2 flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-amber-700" />
              Vital Safety Precautions
            </h3>
            <ul className="space-y-2 text-xs text-amber-800">
              {remedy.precautions.map((prec, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-amber-700 font-bold mt-0.5">!</span>
                  <span className="leading-relaxed">{prec}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Related Plants */}
          {remedy.relatedPlants && remedy.relatedPlants.length > 0 && (
            <div className="pt-2 border-t border-stone-100">
              <h4 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2.5">
                Related Botanical Plants (Indian Flora)
              </h4>
              <div className="flex flex-wrap gap-2">
                {remedy.relatedPlants.map((plantId) => (
                  <button
                    key={plantId}
                    onClick={() => {
                      onSelectPlant(plantId);
                    }}
                    className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 hover:text-emerald-900 text-xs font-semibold px-3 py-1.5 rounded-lg border border-emerald-200/40 transition-colors"
                  >
                    🌱 View {plantId.replace("_", " ").toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
