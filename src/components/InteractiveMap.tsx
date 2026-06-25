import React, { useState } from "react";
import { MapPin, Plane, DollarSign, Star, Info } from "lucide-react";
import { Destination } from "../types";

interface InteractiveMapProps {
  destinations: Destination[];
  onSelectDestination: (dest: Destination) => void;
  t: (key: string) => string;
}

export default function InteractiveMap({ destinations, onSelectDestination, t }: InteractiveMapProps) {
  const [activeDest, setActiveDest] = useState<Destination | null>(null);

  return (
    <div className="relative bg-[#1A1C1E] rounded-3xl overflow-hidden border border-slate-800 shadow-2xl p-6 md:p-8 font-sans">
      {/* Grid overlay for a high-tech/cyber-travel look */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      
      {/* Title */}
      <div className="relative z-10 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
            <span className="text-2xl">🗺️</span> {t("mapTitle") || "Mapa Interactivo de Destinos"}
          </h3>
          <p className="text-sm text-slate-300 mt-1">
            {t("mapSub") || "Haz clic en los pines para explorar precios en tiempo real y reservar."}
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs text-[#00E1D9] bg-slate-900 border border-[#00E1D9]/20 px-3.5 py-1.5 rounded-full self-start">
          <span className="w-2 h-2 rounded-full bg-[#00E1D9] animate-ping" />
          <span>{t("mapLive") || "Tarifas actualizadas hoy"}</span>
        </div>
      </div>

      {/* Map Canvas Frame */}
      <div className="relative w-full aspect-[2/1] min-h-[300px] bg-[#121315] border border-slate-800 rounded-2xl overflow-hidden flex items-center justify-center">
        {/* Simplified Futuristic SVG World Map Background */}
        <svg
          viewBox="0 0 1000 500"
          className="absolute inset-0 w-full h-full opacity-10 pointer-events-none text-slate-500 fill-current"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* North America */}
          <path d="M120,100 L280,110 L300,180 L250,220 L180,240 L160,200 L110,160 Z" />
          <path d="M220,230 L260,260 L240,290 L200,280 Z" /> {/* Central America */}
          {/* South America */}
          <path d="M250,300 L290,320 L320,380 L290,460 L260,470 L240,410 L230,340 Z" />
          {/* Greenland */}
          <path d="M350,50 L450,70 L400,120 L320,100 Z" />
          {/* Africa */}
          <path d="M450,240 L540,200 L580,250 L610,320 L580,390 L530,420 L480,380 L450,300 Z" />
          {/* Madagascar */}
          <path d="M600,390 L620,410 L610,430 L590,410 Z" />
          {/* Europe */}
          <path d="M450,120 L550,110 L580,160 L500,200 L430,170 Z" />
          {/* Asia */}
          <path d="M560,110 L850,90 L900,180 L880,300 L760,320 L680,280 L580,200 Z" />
          {/* India */}
          <path d="M680,260 L710,290 L690,310 Z" />
          {/* Indochina / SE Asia */}
          <path d="M780,280 L820,320 L800,340 L760,310 Z" />
          {/* Australia */}
          <path d="M780,380 L880,370 L910,420 L840,450 L770,410 Z" />
          {/* Japan */}
          <path d="M870,160 L890,170 L880,210 L860,190 Z" />
          {/* UK & Iceland */}
          <path d="M420,120 L440,130 L430,150 Z" />
          {/* Iceland */}
          <path d="M370,110 L390,115 L380,125 Z" />
        </svg>

        {/* Dynamic Flight Routes (Sleek animated arches behind pins) */}
        {activeDest && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
            {/* Origin Bogota/Colombia to Active Destination */}
            {/* Origin is approximate: x: 26%, y: 64% */}
            <path
              d={`M ${0.26 * 1000} ${0.64 * 500} Q ${(0.26 + activeDest.coordinates.x / 100) / 2 * 1000} ${(0.64 + activeDest.coordinates.y / 100) / 2 * 500 - 80} ${activeDest.coordinates.x / 100 * 1000} ${activeDest.coordinates.y / 100 * 500}`}
              fill="none"
              stroke="#00E1D9"
              strokeWidth="2.5"
              strokeDasharray="6 4"
              className="animate-[dash_20s_linear_infinite]"
              style={{
                strokeDashoffset: 100,
                filter: "drop-shadow(0 0 6px #00E1D9)",
              }}
            />
          </svg>
        )}

        {/* Destination Pins */}
        {destinations.map((dest) => {
          const isSelected = activeDest?.id === dest.id;
          return (
            <div
              key={dest.id}
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2 group"
              style={{
                left: `${dest.coordinates.x}%`,
                top: `${dest.coordinates.y}%`,
              }}
            >
              {/* Ripple Ring Effect */}
              <div className="absolute inset-0 w-10 h-10 -left-3 -top-3 rounded-full bg-[#00E1D9]/20 group-hover:bg-[#00E1D9]/40 animate-ping duration-1000 pointer-events-none" />
              <div className="absolute inset-0 w-6 h-6 -left-1 -top-1 rounded-full bg-[#00E1D9]/10 group-hover:bg-[#00E1D9]/20 pointer-events-none border border-[#00E1D9]/30" />

              {/* Pin Button */}
              <button
                onClick={() => setActiveDest(isSelected ? null : dest)}
                className={`relative flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-300 shadow-md ${
                  isSelected
                    ? "bg-[#00E1D9] border-white scale-125 z-20 text-[#2E3033]"
                    : "bg-[#1A1C1E] border-[#00E1D9] hover:bg-[#2E3033] hover:border-white hover:scale-110 text-[#00E1D9]"
                }`}
              >
                <MapPin className="w-4.5 h-4.5" />
              </button>

              {/* Label Tag on Hover */}
              <div className="absolute top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] tracking-wide font-semibold uppercase py-1 px-2.5 rounded-md border border-slate-800 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-md whitespace-nowrap">
                {dest.name} - ${dest.price} USD
              </div>
            </div>
          );
        })}

        {/* Origin Marker (Bogota/Colombia - Home) */}
        <div className="absolute z-10 left-[26%] top-[64%] -translate-x-1/2 -translate-y-1/2">
          <div className="w-4 h-4 rounded-full bg-[#00E1D9] border-2 border-white flex items-center justify-center shadow-lg animate-pulse">
            <span className="absolute w-8 h-8 rounded-full bg-[#00E1D9]/30 animate-pulse" />
          </div>
          <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-[#2E3033] text-[#00E1D9] text-[9px] font-bold py-0.5 px-2 rounded border border-[#00E1D9] pointer-events-none whitespace-nowrap shadow">
            COLOMBIA 🇨🇴
          </div>
        </div>

        {/* Info Overlay Card when Active Pin Selected */}
        {activeDest && (
          <div className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-80 bg-[#2E3033]/95 backdrop-blur-md text-white rounded-2xl border border-slate-700 shadow-2xl p-4 animate-fade-in z-20">
            <button
              onClick={() => setActiveDest(null)}
              className="absolute top-2.5 right-2.5 w-6 h-6 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full flex items-center justify-center text-xs transition"
            >
              ✕
            </button>
            <div className="flex gap-3">
              <img
                src={activeDest.image}
                alt={activeDest.name}
                referrerPolicy="no-referrer"
                className="w-20 h-20 object-cover rounded-lg border border-slate-800"
              />
              <div className="flex-1 min-w-0">
                <span className="text-[10px] font-semibold text-[#00E1D9] uppercase tracking-widest">
                  {activeDest.country}
                </span>
                <h4 className="text-base font-bold truncate leading-tight">{activeDest.name}</h4>
                <div className="flex items-center gap-1 text-xs text-amber-400 mt-1">
                  <Star className="w-3 h-3 fill-current" />
                  <span>{activeDest.rating.toFixed(1)}</span>
                </div>
                <div className="text-sm font-bold text-white mt-1.5 flex items-center">
                  <span className="text-xs text-slate-400 font-normal mr-1">Desde:</span>
                  <span className="text-[#00E1D9]">${activeDest.price} USD</span>
                </div>
              </div>
            </div>
            <p className="text-xs text-slate-300 mt-3.5 line-clamp-2 leading-relaxed">
              {activeDest.description}
            </p>
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => onSelectDestination(activeDest)}
                className="flex-1 bg-[#00E1D9] hover:bg-[#00C4BC] text-[#2E3033] text-xs font-bold py-2.5 px-3 rounded-xl transition-all duration-200 flex items-center justify-center gap-1.5 shadow-lg active:scale-95"
              >
                <Plane className="w-3.5 h-3.5" />
                {t("reserveBtn") || "Reservar Ahora"}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-[#00E1D9] border border-white" />
          <span>Origen (Colombia)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <MapPin className="w-4 h-4 text-[#00E1D9]" />
          <span>Destino Disponible</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-block w-6 border-t border-dashed border-[#00E1D9]" />
          <span>Ruta de Vuelo Directo</span>
        </div>
      </div>
    </div>
  );
}
