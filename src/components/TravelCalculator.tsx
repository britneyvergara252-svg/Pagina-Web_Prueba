import React, { useState, useEffect } from "react";
import { Calculator, Shield, Hotel, Users, Calendar, ArrowRight, CheckCircle } from "lucide-react";
import { Destination } from "../types";

interface TravelCalculatorProps {
  destinations: Destination[];
  onBookWithBudget: (bookingDetails: {
    destinationId: string;
    travelers: number;
    days: number;
    accommodation: string;
    insurance: boolean;
    meals: boolean;
    guide: boolean;
    totalPrice: number;
  }) => void;
  t: (key: string) => string;
}

export default function TravelCalculator({ destinations, onBookWithBudget, t }: TravelCalculatorProps) {
  const [selectedDestId, setSelectedDestId] = useState(destinations[0]?.id || "");
  const [days, setDays] = useState(7);
  const [travelers, setTravelers] = useState(2);
  const [accommodation, setAccommodation] = useState("comfort"); // budget, comfort, luxury
  const [insurance, setInsurance] = useState(true);
  const [meals, setMeals] = useState(false);
  const [guide, setGuide] = useState(true);
  const [totals, setTotals] = useState({
    flightCost: 0,
    hotelCost: 0,
    extrasCost: 0,
    total: 0,
  });

  const selectedDest = destinations.find((d) => d.id === selectedDestId) || destinations[0];

  useEffect(() => {
    if (!selectedDest) return;

    // Flight costs
    const baseFlight = selectedDest.price * 0.45;
    const flightCost = baseFlight * travelers;

    // Hotel daily rates
    let hotelDailyRate = 60;
    if (accommodation === "comfort") hotelDailyRate = 120;
    if (accommodation === "luxury") hotelDailyRate = 280;
    
    const hotelCost = hotelDailyRate * days * travelers;

    // Extras
    let extrasCost = 0;
    if (insurance) extrasCost += 12 * days * travelers;
    if (meals) extrasCost += 35 * days * travelers;
    if (guide) extrasCost += 180;

    const total = flightCost + hotelCost + extrasCost;

    setTotals({
      flightCost: Math.round(flightCost),
      hotelCost: Math.round(hotelCost),
      extrasCost: Math.round(extrasCost),
      total: Math.round(total),
    });
  }, [selectedDestId, days, travelers, accommodation, insurance, meals, guide, selectedDest]);

  const handleBook = () => {
    onBookWithBudget({
      destinationId: selectedDestId,
      travelers,
      days,
      accommodation,
      insurance,
      meals,
      guide,
      totalPrice: totals.total,
    });
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xl overflow-hidden p-6 md:p-8 text-[#1a1a1a] font-sans">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center text-xl shadow-inner border border-slate-100">
          🧮
        </div>
        <div>
          <h3 className="text-xl md:text-2xl font-bold text-slate-900 flex items-center gap-1.5">
            {t("calcTitle") || "Calculadora de Presupuesto"}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {t("calcSub") || "Diseña tu viaje a medida y estima el costo de inmediato."}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* Destination Select */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <span>✈️</span> {t("calcDest") || "Selecciona tu Destino"}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {destinations.map((dest) => (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => setSelectedDestId(dest.id)}
                  className={`px-3 py-2.5 rounded-xl border text-xs font-bold transition-all text-center ${
                    selectedDestId === dest.id
                      ? "bg-[#00E1D9] text-[#2E3033] border-[#00E1D9] shadow-md scale-[1.02]"
                      : "bg-slate-50 text-slate-700 border-slate-200/80 hover:bg-slate-100 hover:border-slate-300"
                  }`}
                >
                  <span className="block text-[14px] mb-1">
                    {dest.name === "Japón" ? "🇯🇵" : dest.name === "París" ? "🇫🇷" : dest.name === "Dubái" ? "🇦🇪" : "🇲🇽"}
                  </span>
                  <span className="block truncate">{dest.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Slider: Days and Travelers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Days */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-semibold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#00A8A2]" />
                  {t("calcDays") || "Duración"}
                </span>
                <span className="text-sm font-black text-slate-800">{days} {days === 1 ? "Día" : "Días"}</span>
              </div>
              <input
                type="range"
                min="3"
                max="30"
                value={days}
                onChange={(e) => setDays(parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#00E1D9]"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                <span>3 días</span>
                <span>15 días</span>
                <span>30 días</span>
              </div>
            </div>

            {/* Travelers */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-semibold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-[#00A8A2]" />
                  {t("calcTravelers") || "Pasajeros"}
                </span>
                <span className="text-sm font-black text-slate-800">{travelers} {travelers === 1 ? "Persona" : "Personas"}</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={travelers}
                onChange={(e) => setTravelers(parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#00E1D9]"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                <span>1 pers</span>
                <span>5 pers</span>
                <span>10 pers</span>
              </div>
            </div>
          </div>

          {/* Accommodation Radio */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
              <Hotel className="w-3.5 h-3.5 text-[#00A8A2]" />
              {t("calcHotel") || "Tipo de Alojamiento"}
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: "budget", name: "Económico", desc: "Hostal / 3★", rate: "$60 USD/d" },
                { id: "comfort", name: "Confort", desc: "Hotel Boutique / 4★", rate: "$120 USD/d" },
                { id: "luxury", name: "Lujo Premium", desc: "Resort de Lujo / 5★", rate: "$280 USD/d" },
              ].map((acc) => (
                <label
                  key={acc.id}
                  className={`flex flex-col p-3 rounded-xl border cursor-pointer transition-all ${
                    accommodation === acc.id
                      ? "bg-slate-50 border-[#00E1D9] text-[#2E3033] ring-1 ring-[#00E1D9]"
                      : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <input
                    type="radio"
                    name="accommodation"
                    value={acc.id}
                    checked={accommodation === acc.id}
                    onChange={() => setAccommodation(acc.id)}
                    className="sr-only"
                  />
                  <span className="text-xs font-bold block">{acc.name}</span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">{acc.desc}</span>
                  <span className="text-[10px] font-semibold text-[#00A8A2] block mt-1.5">{acc.rate}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Add-ons Checklist */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-[#00A8A2]" />
              {t("calcAddons") || "Servicios Adicionales"}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Insurance */}
              <label
                className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                  insurance ? "bg-emerald-50/20 border-emerald-500/40 text-emerald-900" : "bg-white border-slate-200 text-slate-600"
                }`}
              >
                <input
                  type="checkbox"
                  checked={insurance}
                  onChange={(e) => setInsurance(e.target.checked)}
                  className="rounded text-[#00E1D9] focus:ring-[#00E1D9] w-4 h-4 accent-[#00E1D9]"
                />
                <div className="min-w-0">
                  <span className="text-xs font-bold block">Seguro Viaje</span>
                  <span className="text-[9px] text-slate-400 block font-normal">+$12 USD persona/día</span>
                </div>
              </label>

              {/* Meals */}
              <label
                className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                  meals ? "bg-emerald-50/20 border-emerald-500/40 text-emerald-900" : "bg-white border-slate-200 text-slate-600"
                }`}
              >
                <input
                  type="checkbox"
                  checked={meals}
                  onChange={(e) => setMeals(e.target.checked)}
                  className="rounded text-[#00E1D9] focus:ring-[#00E1D9] w-4 h-4 accent-[#00E1D9]"
                />
                <div className="min-w-0">
                  <span className="text-xs font-bold block">Pensión Completa</span>
                  <span className="text-[9px] text-slate-400 block font-normal">+$35 USD persona/día</span>
                </div>
              </label>

              {/* Guide */}
              <label
                className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                  guide ? "bg-emerald-50/20 border-emerald-500/40 text-emerald-900" : "bg-white border-slate-200 text-slate-600"
                }`}
              >
                <input
                  type="checkbox"
                  checked={guide}
                  onChange={(e) => setGuide(e.target.checked)}
                  className="rounded text-[#00E1D9] focus:ring-[#00E1D9] w-4 h-4 accent-[#00E1D9]"
                />
                <div className="min-w-0">
                  <span className="text-xs font-bold block">Guía Privado</span>
                  <span className="text-[9px] text-slate-400 block font-normal">+$180 USD tarifa fija</span>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Dynamic Receipt/Result Card Column (Deep Charcoal/Black from the brand!) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#2E3033] to-[#121315] border border-slate-800 rounded-2xl p-6 text-white shadow-lg flex flex-col justify-between self-stretch">
          <div>
            <h4 className="text-sm font-bold tracking-widest text-[#00E1D9] uppercase border-b border-slate-800 pb-3 mb-4 flex items-center justify-between">
              <span>{t("calcBreakdown") || "Desglose de Cotización"}</span>
              <Calculator className="w-4 h-4 text-[#00E1D9]" />
            </h4>

            {/* Bill Rows */}
            <div className="space-y-3.5 text-xs">
              <div className="flex justify-between items-center text-slate-300">
                <span>Destino Base ({selectedDest?.name}):</span>
                <span className="font-semibold text-white">${selectedDest?.price} USD</span>
              </div>
              <div className="flex justify-between items-center text-slate-300">
                <span>Tiquetes Aéreos ({travelers} pers):</span>
                <span className="font-semibold text-white">${totals.flightCost} USD</span>
              </div>
              <div className="flex justify-between items-center text-slate-300">
                <span>Alojamiento ({days} noches):</span>
                <span className="font-semibold text-white">${totals.hotelCost} USD</span>
              </div>
              <div className="flex justify-between items-center text-slate-300">
                <span>Servicios y Extras:</span>
                <span className="font-semibold text-white">${totals.extrasCost} USD</span>
              </div>

              <div className="border-t border-slate-800 pt-4 mt-4 flex justify-between items-end">
                <div>
                  <span className="text-[10px] font-bold text-[#00E1D9] tracking-wider uppercase block">
                    {t("calcTotal") || "PRESUPUESTO TOTAL ESTIMADO"}
                  </span>
                  <span className="text-[11px] text-slate-400">Impuestos y tasas incluidos</span>
                </div>
                <div className="text-right">
                  <span className="text-3xl font-black text-white block leading-none">
                    ${totals.total.toLocaleString()}
                  </span>
                  <span className="text-xs text-[#00E1D9] font-bold">USD</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Call */}
          <div className="mt-8 pt-4 border-t border-slate-800">
            <div className="flex items-start gap-2.5 mb-4 text-xs text-slate-300">
              <CheckCircle className="w-4.5 h-4.5 text-[#00E1D9] shrink-0 mt-0.5" />
              <span>Garantía de Viaje Seguro: seguro de equipaje, cancelación flexible y asesoría 24/7.</span>
            </div>
            
            <button
              onClick={handleBook}
              className="w-full bg-[#00E1D9] hover:bg-[#00C4BC] text-[#2E3033] font-bold text-xs py-3 px-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 group active:scale-95"
            >
              <span>{t("calcBookNow") || "Comprar con este Presupuesto"}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
