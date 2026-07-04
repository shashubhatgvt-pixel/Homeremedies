import React from "react";
import { X, Sprout, Leaf, Award, Map, Droplet, HelpCircle } from "lucide-react";
import { Plant } from "../types";

interface PlantDetailModalProps {
  plant: Plant;
  onClose: () => void;
}

export default function PlantDetailModal({ plant, onClose }: PlantDetailModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl border border-stone-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Top Gradient */}
        <div className="h-2 bg-gradient-to-r from-emerald-600 to-green-500" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-stone-700 bg-white/85 hover:bg-white hover:text-stone-900 rounded-full shadow-md transition-all"
          id="close-plant-modal"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header Image Panel */}
        <div className="relative h-48 md:h-56 w-full flex-none bg-stone-100">
          <img
            src={plant.imageUrl}
            alt={plant.englishName}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/40 to-transparent" />
          <div className="absolute bottom-5 left-6 text-white">
            <span className="text-[10px] md:text-xs font-mono font-bold tracking-widest text-emerald-300 uppercase block mb-1">
              {plant.scientificName}
            </span>
            <h2 className="text-xl md:text-3xl font-serif font-bold leading-tight">
              {plant.englishName}
            </h2>
            <p className="text-stone-300 text-xs md:text-sm font-medium mt-0.5">
              Traditional: {plant.localName}
            </p>
          </div>
        </div>

        {/* Content Panel - Scrollable */}
        <div className="p-6 md:p-8 overflow-y-auto space-y-6 flex-1 text-stone-700 text-sm">
          {/* Medicinal Uses */}
          <div>
            <h3 className="text-stone-800 font-semibold mb-2.5 flex items-center gap-1.5 border-b border-stone-100 pb-1.5">
              <Leaf className="h-4 w-4 text-emerald-600" />
              Medicinal Actions & Uses
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {plant.medicinalUses.map((use, idx) => (
                <li
                  key={idx}
                  className="bg-emerald-50/30 border border-emerald-100/40 p-2.5 rounded-xl text-stone-700 text-xs flex items-start gap-2"
                >
                  <span className="text-emerald-700 font-bold">•</span>
                  <span>{use}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Grid: Parts Used & Growing Method */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Parts Used */}
            <div className="bg-stone-50 border border-stone-200/50 p-5 rounded-2xl">
              <h4 className="text-stone-800 font-bold mb-3 flex items-center gap-1.5">
                <Award className="h-4 w-4 text-emerald-600" />
                Therapeutic Parts Harvested
              </h4>
              <div className="flex flex-wrap gap-2">
                {plant.partsUsed.map((part, idx) => (
                  <span
                    key={idx}
                    className="bg-white text-stone-700 text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-stone-200 shadow-xs"
                  >
                    🍃 {part}
                  </span>
                ))}
              </div>
            </div>

            {/* General Growth Summary */}
            <div className="bg-emerald-50/25 border border-emerald-100/50 p-5 rounded-2xl">
              <h4 className="text-emerald-900 font-bold mb-2 flex items-center gap-1.5">
                <Droplet className="h-4 w-4 text-emerald-700" />
                Ideal Conditions
              </h4>
              <p className="text-xs text-stone-600 leading-relaxed">
                Requires rich organic loamy substrate, gentle morning sunlight, and localized drip moisture. Avoid waterlogging. Highly compatible with home composting.
              </p>
            </div>
          </div>

          {/* Growing Method */}
          <div>
            <h3 className="text-stone-800 font-semibold mb-2 flex items-center gap-1.5 border-b border-stone-100 pb-1.5">
              <Sprout className="h-4 w-4 text-emerald-600" />
              Organic Cultivation Method (Krishi Vidhi)
            </h3>
            <p className="text-stone-600 leading-relaxed bg-stone-50 p-4 rounded-xl border border-stone-200/40">
              {plant.growingMethod}
            </p>
          </div>

          {/* Sustainability Tips */}
          <div className="bg-emerald-800 text-emerald-50 p-6 rounded-2xl shadow-inner relative overflow-hidden">
            <div className="absolute right-0 bottom-0 opacity-10 translate-y-6 translate-x-4">
              <Leaf className="h-36 w-36" />
            </div>
            <h3 className="text-emerald-100 font-bold text-base mb-2 flex items-center gap-2">
              <Map className="h-5 w-5 text-emerald-300" />
              Sustainability & Ecology Tips
            </h3>
            <p className="text-xs text-emerald-100/90 leading-relaxed font-sans">
              {plant.sustainabilityTips}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
