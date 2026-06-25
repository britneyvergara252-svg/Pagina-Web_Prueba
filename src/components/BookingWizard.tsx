import React, { useState } from "react";
import { CreditCard, Shield, Landmark, Send, Calendar, Users, Briefcase, ChevronRight, ChevronLeft, Download, Printer, CheckCircle, Smartphone, AlertCircle, Copy, Check } from "lucide-react";
import { Destination } from "../types";

interface BookingWizardProps {
  destinations: Destination[];
  initialDestinationId?: string;
  initialCalculatedPrice?: number;
  initialDetails?: {
    travelers: number;
    days: number;
    accommodation: string;
    insurance: boolean;
    meals: boolean;
    guide: boolean;
  };
  onClose: () => void;
  t: (key: string) => string;
}

export default function BookingWizard({
  destinations,
  initialDestinationId,
  initialCalculatedPrice,
  initialDetails,
  onClose,
  t,
}: BookingWizardProps) {
  const [step, setStep] = useState(1);
  const [selectedDestId, setSelectedDestId] = useState(initialDestinationId || destinations[0]?.id || "");
  const [travelersCount, setTravelersCount] = useState(initialDetails?.travelers || 1);
  const [travelDays, setTravelDays] = useState(initialDetails?.days || 7);
  const [travelDate, setTravelDate] = useState("");
  
  // Passenger details
  const [passengerName, setPassengerName] = useState("");
  const [passengerEmail, setPassengerEmail] = useState("");
  const [passengerPhone, setPassengerPhone] = useState("");
  const [passengerPassport, setPassengerPassport] = useState("");

  // Payment Method and Details
  const [paymentMethod, setPaymentMethod] = useState("credit_card"); // credit_card, pse, paypal, crypto
  
  // Credit card details
  const [cardNumber, setCardNumber] = useState("");
  const [cardHolder, setCardHolder] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardFocused, setCardFocused] = useState(false); // for flipping the card 180deg

  // PSE details
  const [pseBank, setPseBank] = useState("");
  const [pseDocType, setPseDocType] = useState("CC");
  const [pseDocNumber, setPseDocNumber] = useState("");

  // Crypto details
  const [cryptoSelected, setCryptoSelected] = useState("USDT");
  const [copiedAddress, setCopiedAddress] = useState(false);

  // Completion states
  const [isProcessing, setIsProcessing] = useState(false);
  const [ticketCode, setTicketCode] = useState("");
  const [boardingPassDetails, setBoardingPassDetails] = useState<any>(null);

  const selectedDest = destinations.find((d) => d.id === selectedDestId) || destinations[0];

  // Calculate final dynamic price
  const calculatePrice = () => {
    if (initialCalculatedPrice && selectedDestId === initialDestinationId) {
      return initialCalculatedPrice;
    }
    if (!selectedDest) return 0;
    
    // Base formula
    const base = selectedDest.price;
    const accommodationMultiplier = initialDetails?.accommodation === "luxury" ? 1.8 : initialDetails?.accommodation === "comfort" ? 1.3 : 1.0;
    const extraServices = (initialDetails?.insurance ? 12 : 0) + (initialDetails?.meals ? 35 : 0);
    
    const dailyPrice = (60 * accommodationMultiplier + extraServices) * travelDays;
    const flightPrice = base * 0.45;

    return Math.round((flightPrice + dailyPrice) * travelersCount + (initialDetails?.guide ? 180 : 0));
  };

  const totalPrice = calculatePrice();

  // Validate Step 1
  const isStep1Valid = () => {
    return selectedDestId !== "" && travelersCount >= 1 && travelDays >= 3 && travelDate !== "";
  };

  // Validate Step 2
  const isStep2Valid = () => {
    return (
      passengerName.trim().length > 3 &&
      passengerEmail.includes("@") &&
      passengerPhone.trim().length > 5 &&
      passengerPassport.trim().length > 4
    );
  };

  // Validate Step 3
  const isStep3Valid = () => {
    if (paymentMethod === "credit_card") {
      return (
        cardNumber.replace(/\s/g, "").length === 16 &&
        cardHolder.trim().length > 3 &&
        cardExpiry.length === 5 &&
        cardCvv.length >= 3
      );
    }
    if (paymentMethod === "pse") {
      return pseBank !== "" && pseDocNumber.trim().length > 5;
    }
    return true; // PayPal and Crypto are pre-approved or simulated
  };

  const handleNextStep = () => {
    if (step === 1 && isStep1Valid()) setStep(2);
    else if (step === 2 && isStep2Valid()) setStep(3);
  };

  const handlePrevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  // Run final virtual purchase trigger
  const handlePurchase = () => {
    if (!isStep3Valid()) return;

    setIsProcessing(true);

    // Simulate safe virtual payment authorization delay
    setTimeout(() => {
      const code = `VS-${Math.floor(Math.random() * 900000 + 100000)}`;
      setTicketCode(code);
      setBoardingPassDetails({
        code,
        destination: selectedDest.name,
        country: selectedDest.country,
        passenger: passengerName,
        email: passengerEmail,
        phone: passengerPhone,
        passport: passengerPassport,
        date: travelDate,
        duration: `${travelDays} días / ${travelDays - 1} noches`,
        travelers: travelersCount,
        pricePaid: totalPrice,
        method: paymentMethod === "credit_card" ? "Visa/Mastercard" : paymentMethod === "pse" ? `PSE (${pseBank})` : paymentMethod === "paypal" ? "PayPal" : `Criptomonedas (${cryptoSelected})`,
        flightNum: `VS-${Math.floor(Math.random() * 800 + 100)}`,
        gate: `${String.fromCharCode(65 + Math.floor(Math.random() * 6))}${Math.floor(Math.random() * 15 + 1)}`,
        seat: `${Math.floor(Math.random() * 30 + 1)}${String.fromCharCode(65 + Math.floor(Math.random() * 6))}`,
        class: travelersCount === 1 && Math.random() > 0.5 ? "First Class" : "Business/Eco Class",
      });
      setIsProcessing(false);
      setStep(4);
    }, 2000);
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      setCardNumber(parts.join(" "));
    } else {
      setCardNumber(v);
    }
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    if (v.length >= 2) {
      setCardExpiry(`${v.substring(0, 2)}/${v.substring(2, 4)}`);
    } else {
      setCardExpiry(v);
    }
  };

  const copyAddress = () => {
    const address = cryptoSelected === "USDT" 
      ? "0x71C7656EC7ab88b098defB751B7401B5f6d8976F" 
      : cryptoSelected === "BTC" 
        ? "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh" 
        : "0x71C7656EC7ab88b098defB751B7401B5f6d8976F";
    navigator.clipboard.writeText(address);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-4xl shadow-2xl overflow-hidden border border-slate-100 flex flex-col md:flex-row relative animate-fade-in max-h-[90vh]">
        
        {/* Left decoration sidebar with booking details summary */}
        <div className="w-full md:w-80 bg-gradient-to-b from-[#2E3033] to-[#121315] text-white p-6 md:p-8 flex flex-col justify-between border-r border-slate-800">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="text-2xl">🌎</span>
              <span className="font-extrabold tracking-wider text-sm uppercase text-[#00E1D9]">viajes y viajes</span>
            </div>

            <div className="space-y-5">
              <h3 className="text-lg font-bold border-b border-slate-800 pb-2 text-[#00E1D9]">
                Resumen de Reserva
              </h3>

              {/* Destination Photo preview */}
              <div className="relative rounded-xl overflow-hidden h-32 border border-blue-900/40">
                <img
                  src={selectedDest.image}
                  alt={selectedDest.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-2.5">
                  <div>
                    <span className="text-[9px] bg-[#00E1D9] text-[#2E3033] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">
                      {selectedDest.country}
                    </span>
                    <h4 className="text-xs font-bold truncate mt-0.5">{selectedDest.name}</h4>
                  </div>
                </div>
              </div>

              {/* Booking Specs */}
              <div className="space-y-3.5 text-xs">
                <div className="flex justify-between items-center text-slate-300">
                  <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-[#00E1D9]" /> Pasajeros:</span>
                  <span className="font-bold text-white">{travelersCount} {travelersCount === 1 ? "viajero" : "viajeros"}</span>
                </div>
                <div className="flex justify-between items-center text-slate-300">
                  <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-[#00E1D9]" /> Duración:</span>
                  <span className="font-bold text-white">{travelDays} días</span>
                </div>
                <div className="flex justify-between items-center text-slate-300">
                  <span className="flex items-center gap-1.5"><Briefcase className="w-3.5 h-3.5 text-[#00E1D9]" /> Salida:</span>
                  <span className="font-bold text-white">{travelDate || "No seleccionada"}</span>
                </div>
                {initialDetails?.accommodation && (
                  <div className="flex justify-between items-center text-slate-300">
                    <span className="flex items-center gap-1.5"><Landmark className="w-3.5 h-3.5 text-[#00E1D9]" /> Hotel Class:</span>
                    <span className="font-bold text-white uppercase">{initialDetails.accommodation}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-6 mt-6">
            <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Total a pagar:</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-3xl font-black text-white">${totalPrice.toLocaleString()}</span>
              <span className="text-[#00E1D9] font-bold text-xs">USD</span>
            </div>
            <div className="mt-3 flex items-center gap-1.5 text-[10px] text-[#00E1D9] bg-[#00E1D9]/10 px-2 py-1 rounded border border-[#00E1D9]/20">
              <Shield className="w-3.5 h-3.5 shrink-0 text-[#00E1D9]" />
              <span>Pasarela de Pago Virtual Segura</span>
            </div>
          </div>
        </div>

        {/* Right Form Fields Column */}
        <div className="flex-1 p-6 md:p-8 flex flex-col justify-between overflow-y-auto max-h-full">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center text-sm transition"
          >
            ✕
          </button>

          {/* Steps Indicator Bar (not shown on completion step 4) */}
          {step < 4 && (
            <div className="flex items-center gap-2 mb-6">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex-1 flex items-center gap-2">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-all ${
                      step >= s
                        ? "bg-[#00E1D9] text-[#2E3033]"
                        : "bg-slate-100 text-slate-400 border border-slate-200"
                    }`}
                  >
                    {s}
                  </div>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider hidden sm:inline ${
                      step === s ? "text-slate-800" : "text-slate-400"
                    }`}
                  >
                    {s === 1 ? "Planificación" : s === 2 ? "Viajeros" : "Pago Virtual"}
                  </span>
                  {s < 3 && <ChevronRight className="w-3.5 h-3.5 text-slate-300" />}
                </div>
              ))}
            </div>
          )}

          {/* Form Step Content */}
          <div className="flex-1 min-h-[300px] flex flex-col justify-center">
            
            {/* STEP 1: Route Planning details */}
            {step === 1 && (
              <div className="space-y-4 animate-fade-in">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Personaliza tu Itinerario</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Confirma tu destino preferido, número de pasajeros y fecha exacta de despegue.
                  </p>
                </div>

                <div className="space-y-3.5">
                  {/* Select Destination Dropdown */}
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide mb-1.5">
                      Destino de Viaje
                    </label>
                    <select
                      value={selectedDestId}
                      onChange={(e) => setSelectedDestId(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-[#005ED9] focus:border-[#005ED9] font-medium"
                    >
                      {destinations.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.name} ({d.country}) — Desde ${d.price} USD
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Departure Date */}
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide mb-1.5">
                        Fecha de Salida
                      </label>
                      <input
                        type="date"
                        value={travelDate}
                        onChange={(e) => setTravelDate(e.target.value)}
                        min="2026-06-25"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-[#005ED9] focus:border-[#005ED9]"
                      />
                    </div>

                    {/* Duration input */}
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide mb-1.5">
                        Duración del Viaje (Días)
                      </label>
                      <input
                        type="number"
                        min="3"
                        max="30"
                        value={travelDays}
                        onChange={(e) => setTravelDays(parseInt(e.target.value) || 3)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-[#005ED9] focus:border-[#005ED9]"
                      />
                    </div>
                  </div>

                  {/* Travelers adjustment */}
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide mb-1.5">
                      Número de Pasajeros
                    </label>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setTravelersCount(Math.max(1, travelersCount - 1))}
                        className="w-10 h-10 bg-slate-100 hover:bg-slate-200 active:scale-95 rounded-xl font-bold text-slate-700 text-lg transition"
                      >
                        -
                      </button>
                      <div className="w-14 text-center font-black text-slate-800 text-lg">
                        {travelersCount}
                      </div>
                      <button
                        type="button"
                        onClick={() => setTravelersCount(Math.min(10, travelersCount + 1))}
                        className="w-10 h-10 bg-slate-100 hover:bg-slate-200 active:scale-95 rounded-xl font-bold text-slate-700 text-lg transition"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: Passenger detail inputs */}
            {step === 2 && (
              <div className="space-y-4 animate-fade-in">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Datos del Viajero Titular</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Registra los datos exactos del pasaporte para procesar tu reserva aérea internacional.
                  </p>
                </div>

                <div className="space-y-3.5">
                  {/* Full name */}
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide mb-1.5">
                      Nombre Completo (como figura en pasaporte)
                    </label>
                    <input
                      type="text"
                      value={passengerName}
                      onChange={(e) => setPassengerName(e.target.value)}
                      placeholder="Ej: Britney Vergara"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-[#005ED9] focus:border-[#005ED9]"
                    />
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide mb-1.5">
                        Correo Electrónico
                      </label>
                      <input
                        type="email"
                        value={passengerEmail}
                        onChange={(e) => setPassengerEmail(e.target.value)}
                        placeholder="ejemplo@correo.com"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-[#005ED9] focus:border-[#005ED9]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide mb-1.5">
                        Número de Celular
                      </label>
                      <input
                        type="tel"
                        value={passengerPhone}
                        onChange={(e) => setPassengerPhone(e.target.value)}
                        placeholder="+57 323..."
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-[#005ED9] focus:border-[#005ED9]"
                      />
                    </div>
                  </div>

                  {/* Passport number */}
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide mb-1.5">
                      Número de Pasaporte (Válido mín. 6 meses)
                    </label>
                    <input
                      type="text"
                      value={passengerPassport}
                      onChange={(e) => setPassengerPassport(e.target.value)}
                      placeholder="Ej: AU123456"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-[#005ED9] focus:border-[#005ED9] uppercase"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: Virtual Payment Gateway (Fully structured with visual Credit Card or alternate methods) */}
            {step === 3 && (
              <div className="space-y-4 animate-fade-in">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Método de Pago Virtual</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Selecciona tu pasarela preferida. Los fondos se procesarán a través de encriptación SSL de 256 bits.
                  </p>
                </div>

                {/* Horizontal payment method selection tabs */}
                <div className="grid grid-cols-4 gap-1.5">
                  {[
                    { id: "credit_card", label: "Tarjeta", icon: "💳" },
                    { id: "pse", label: "PSE", icon: "🏦" },
                    { id: "paypal", label: "PayPal", icon: "💎" },
                    { id: "crypto", label: "Crypto", icon: "🪙" },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPaymentMethod(m.id)}
                      className={`py-2 px-1 text-xs font-bold rounded-xl border flex flex-col items-center justify-center gap-1 transition ${
                        paymentMethod === m.id
                          ? "bg-[#00E1D9] text-[#2E3033] border-[#00E1D9] shadow-sm"
                          : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      <span className="text-base">{m.icon}</span>
                      <span>{m.label}</span>
                    </button>
                  ))}
                </div>

                {/* Sub-form based on method */}
                <div className="mt-4">
                  {/* Option A: CREDIT CARD WITH LIVE VISUAL FLIP CARD */}
                  {paymentMethod === "credit_card" && (
                    <div className="space-y-4">
                      {/* Live Flippable Credit Card Representation */}
                      <div className="relative w-full h-44 mx-auto max-w-[340px] perspective mb-5">
                        <div
                          className={`relative w-full h-full transition-transform duration-500 transform-style-preserve-3d ${
                            cardFocused ? "rotate-y-180" : ""
                          }`}
                        >
                          {/* Card Front */}
                          <div className="absolute inset-0 bg-gradient-to-r from-[#2E3033] to-[#45494E] rounded-2xl p-5 text-white flex flex-col justify-between shadow-lg backface-hidden border border-[#00E1D9]/35">
                            <div className="flex justify-between items-start">
                              <div className="w-10 h-7 bg-amber-200/90 rounded-md shadow-inner relative overflow-hidden flex items-center justify-center">
                                {/* Golden chip lines */}
                                <div className="absolute inset-1 border border-amber-500/30 rounded" />
                              </div>
                              <span className="text-sm font-bold tracking-wider italic">Visa Premium</span>
                            </div>

                            <div className="text-base font-mono tracking-[0.2em] my-3 select-all text-center">
                              {cardNumber || "•••• •••• •••• ••••"}
                            </div>

                            <div className="flex justify-between items-end">
                              <div className="truncate max-w-[70%]">
                                <span className="text-[8px] text-blue-200 uppercase tracking-widest block">Tarjetahabiente</span>
                                <span className="text-xs font-bold font-mono uppercase block truncate">{cardHolder || "Britney Vergara"}</span>
                              </div>
                              <div>
                                <span className="text-[8px] text-blue-200 uppercase tracking-widest block">Vence</span>
                                <span className="text-xs font-bold font-mono block">{cardExpiry || "MM/AA"}</span>
                              </div>
                            </div>
                          </div>

                          {/* Card Back (for CVV) */}
                          <div className="absolute inset-0 bg-gradient-to-r from-[#001F5B] to-slate-950 rounded-2xl p-5 text-white flex flex-col justify-between shadow-lg rotate-y-180 backface-hidden">
                            <div className="w-full h-8 bg-slate-900 -mx-5 mt-2" />
                            
                            <div>
                              <div className="bg-slate-200 h-7 rounded text-slate-800 text-right pr-3 font-mono font-bold flex items-center justify-end text-xs">
                                <span className="text-[8px] text-slate-500 uppercase tracking-wider mr-2 font-sans">Firma / CVV</span>
                                {cardCvv || "•••"}
                              </div>
                            </div>

                            <div className="flex justify-between items-end text-[8px] text-slate-400">
                              <span>Soporte ViajaSeguroLV: +57 3232376999</span>
                              <span className="font-bold">CVV SEGURIDAD</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Card Inputs */}
                      <div className="space-y-3 text-xs">
                        {/* Name */}
                        <div>
                          <label className="block font-bold text-slate-600 uppercase tracking-wide mb-1">Nombre en Tarjeta</label>
                          <input
                            type="text"
                            value={cardHolder}
                            onChange={(e) => setCardHolder(e.target.value)}
                            onFocus={() => setCardFocused(false)}
                            placeholder="Nombre del titular"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:ring-[#005ED9]"
                          />
                        </div>

                        {/* Card Number */}
                        <div>
                          <label className="block font-bold text-slate-600 uppercase tracking-wide mb-1">Número de Tarjeta</label>
                          <input
                            type="text"
                            value={cardNumber}
                            onChange={(e) => formatCardNumber(e.target.value)}
                            onFocus={() => setCardFocused(false)}
                            maxLength={19}
                            placeholder="4000 1234 5678 9010"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:ring-[#005ED9] font-mono"
                          />
                        </div>

                        {/* Expiry and CVV */}
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block font-bold text-slate-600 uppercase tracking-wide mb-1">Fecha de Vencimiento</label>
                            <input
                              type="text"
                              value={cardExpiry}
                              onChange={(e) => formatExpiry(e.target.value)}
                              onFocus={() => setCardFocused(false)}
                              maxLength={5}
                              placeholder="MM/AA"
                              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:ring-[#005ED9] font-mono"
                            />
                          </div>
                          <div>
                            <label className="block font-bold text-slate-600 uppercase tracking-wide mb-1">Código de Seguridad (CVV)</label>
                            <input
                              type="password"
                              value={cardCvv}
                              onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, "").substring(0, 4))}
                              onFocus={() => setCardFocused(true)}
                              onBlur={() => setCardFocused(false)}
                              maxLength={4}
                              placeholder="123"
                              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:ring-[#005ED9] font-mono"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Option B: PSE BANK TRANSFER */}
                  {paymentMethod === "pse" && (
                    <div className="space-y-3 text-xs animate-fade-in">
                      <div className="flex items-center gap-2 bg-blue-50 text-blue-900 p-2.5 rounded-lg border border-blue-200 mb-3">
                        <Landmark className="w-5 h-5 text-blue-600 shrink-0" />
                        <span className="text-[10px]">PSE te redirigirá de manera segura a la interfaz de tu banco preferido para autorizar el débito directo.</span>
                      </div>

                      {/* Select bank */}
                      <div>
                        <label className="block font-bold text-slate-600 uppercase tracking-wide mb-1.5">Banco de Origen</label>
                        <select
                          value={pseBank}
                          onChange={(e) => setPseBank(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-[#005ED9]"
                        >
                          <option value="">Selecciona tu Entidad Financiera</option>
                          <option value="Bancolombia">Bancolombia</option>
                          <option value="Banco de Bogota">Banco de Bogotá</option>
                          <option value="Davivienda">Davivienda</option>
                          <option value="Nequi">Nequi</option>
                          <option value="Daviplata">Daviplata</option>
                          <option value="Banco Falabella">Banco Falabella</option>
                          <option value="Scotiabank Colpatria">Scotiabank Colpatria</option>
                          <option value="Banco BBVA">Banco BBVA</option>
                        </select>
                      </div>

                      {/* Document details */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block font-bold text-slate-600 uppercase tracking-wide mb-1.5">Tipo Doc</label>
                          <select
                            value={pseDocType}
                            onChange={(e) => setPseDocType(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:ring-[#005ED9]"
                          >
                            <option value="CC">Cédula Ciudadanía</option>
                            <option value="CE">Cédula Extranjería</option>
                            <option value="NIT">NIT / Empresa</option>
                            <option value="PP">Pasaporte</option>
                          </select>
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block font-bold text-slate-600 uppercase tracking-wide mb-1.5">Número de Documento</label>
                          <input
                            type="text"
                            value={pseDocNumber}
                            onChange={(e) => setPseDocNumber(e.target.value.replace(/\D/g, ""))}
                            placeholder="Ingresa número"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:ring-[#005ED9]"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Option C: PAYPAL */}
                  {paymentMethod === "paypal" && (
                    <div className="text-center py-6 px-4 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col items-center justify-center text-xs animate-fade-in">
                      <div className="text-3xl mb-2">💎</div>
                      <h4 className="font-bold text-slate-800 text-sm">PayPal Checkout Virtual</h4>
                      <p className="text-slate-500 max-w-xs mt-1.5 mb-4 leading-normal">
                        Serás redireccionado a un popover seguro de PayPal donde podrás loguearte con tu saldo, débito o crédito internacional.
                      </p>
                      <button
                        type="button"
                        className="bg-amber-400 hover:bg-amber-500 font-extrabold text-[#111] px-6 py-2.5 rounded-full shadow-md text-xs transition active:scale-95 flex items-center gap-2"
                      >
                        <CreditCard className="w-4 h-4 text-blue-900" />
                        <span>Pagar con PayPal Express</span>
                      </button>
                    </div>
                  )}

                  {/* Option D: CRYPTO */}
                  {paymentMethod === "crypto" && (
                    <div className="bg-slate-900 text-slate-100 p-4 rounded-2xl border border-slate-800 text-xs space-y-3.5 animate-fade-in">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                        <span className="font-bold uppercase tracking-wider text-[#8EC5FF]">Enviar Criptomonedas</span>
                        <div className="flex gap-1.5">
                          {["USDT", "BTC", "ETH"].map((cry) => (
                            <button
                              key={cry}
                              type="button"
                              onClick={() => setCryptoSelected(cry)}
                              className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                cryptoSelected === cry ? "bg-[#005ED9] text-white" : "bg-slate-800 text-slate-400"
                              }`}
                            >
                              {cry}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* QR and Details */}
                      <div className="flex items-center gap-4">
                        <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center p-1.5 shrink-0 shadow">
                          {/* Simulated QR Code */}
                          <div className="w-full h-full bg-[linear-gradient(45deg,#000_25%,transparent_25%),linear-gradient(-45deg,#000_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#000_75%),linear-gradient(-45deg,transparent_75%,#000_75%)] bg-[size:10px_10px] bg-slate-900 opacity-80" />
                        </div>
                        <div className="flex-1 min-w-0 space-y-2">
                          <div>
                            <span className="text-[9px] text-slate-400 block font-semibold">DIRECCIÓN DE DEPÓSITO ({cryptoSelected})</span>
                            <div className="flex items-center gap-1.5 bg-slate-950 p-1.5 rounded border border-slate-800 font-mono text-[9px] mt-0.5 overflow-hidden">
                              <span className="truncate flex-1">
                                {cryptoSelected === "USDT" 
                                  ? "0x71C7656EC7ab88b098defB751B7401B5f6d8976F" 
                                  : cryptoSelected === "BTC" 
                                    ? "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh" 
                                    : "0x71C7656EC7ab88b098defB751B7401B5f6d8976F"}
                              </span>
                              <button
                                type="button"
                                onClick={copyAddress}
                                className="text-blue-400 hover:text-white shrink-0"
                                title="Copiar dirección"
                              >
                                {copiedAddress ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                              </button>
                            </div>
                          </div>

                          <div>
                            <span className="text-[9px] text-slate-400 block font-semibold">TASA RED</span>
                            <span className="text-[#8EC5FF] font-bold block">{cryptoSelected === "USDT" ? "TRC20 / ERC20" : cryptoSelected === "BTC" ? "SegWit Nativa" : "ERC20"}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 text-[9px] bg-blue-950/40 p-2 rounded border border-blue-900/30 text-blue-200">
                        <AlertCircle className="w-4 h-4 text-cyan-400 shrink-0" />
                        <span>Verificación automática de Blockchain completada tras 1 confirmación de red.</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* STEP 4: BOARDING PASS GENERATION & CONFIRMED TICKET */}
            {step === 4 && boardingPassDetails && (
              <div className="space-y-5 animate-fade-in">
                {/* Celebration Header */}
                <div className="text-center py-2">
                  <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-emerald-600 text-2xl shadow border border-emerald-100 animate-bounce mb-3">
                    🎉
                  </div>
                  <h3 className="text-xl font-black text-slate-900">¡Compra Virtual Completada!</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Tu pago ha sido debitado y tu boleto de vuelo premium está listo. ¡Bienvenido a bordo!
                  </p>
                </div>

                {/* BOARDING PASS / PASE DE ABORDAR PREMIUM */}
                <div className="relative rounded-2xl bg-gradient-to-r from-blue-900 via-blue-950 to-slate-950 text-white shadow-xl overflow-hidden border border-blue-900/60 font-sans max-w-lg mx-auto select-all">
                  
                  {/* Punch Hole details on sides */}
                  <div className="absolute top-1/2 -left-3 w-6 h-6 rounded-full bg-white z-20 border-r border-blue-950" />
                  <div className="absolute top-1/2 -right-3 w-6 h-6 rounded-full bg-white z-20 border-l border-blue-950" />

                  {/* Upper Pass */}
                  <div className="p-4 border-b border-dashed border-blue-800 pb-5">
                    <div className="flex justify-between items-center text-[10px] text-blue-300 tracking-wider font-bold mb-3.5">
                      <span>PASE DE ABORDAR INTERNACIONAL</span>
                      <span className="text-[#8EC5FF]">{boardingPassDetails.class}</span>
                    </div>

                    {/* Flight Locations */}
                    <div className="flex justify-between items-center text-center">
                      <div className="text-left">
                        <span className="text-3xl font-black block tracking-tight">BOG</span>
                        <span className="text-[10px] text-blue-200 block uppercase">BOGOTÁ, COL</span>
                      </div>
                      <div className="flex-1 flex flex-col items-center justify-center px-4 relative">
                        <span className="text-xs text-[#8EC5FF] font-mono tracking-widest">{boardingPassDetails.flightNum}</span>
                        <div className="w-full h-0.5 bg-blue-800/80 relative my-2">
                          <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 text-blue-400 rotate-90">✈️</div>
                        </div>
                        <span className="text-[9px] text-blue-300 uppercase block">Vuelo Directo</span>
                      </div>
                      <div className="text-right">
                        <span className="text-3xl font-black text-[#8EC5FF] block tracking-tight">
                          {boardingPassDetails.destination === "Japón" ? "NRT" : boardingPassDetails.destination === "París" ? "CDG" : boardingPassDetails.destination === "Dubái" ? "DXB" : "CUN"}
                        </span>
                        <span className="text-[10px] text-blue-200 block uppercase truncate max-w-[100px]">{boardingPassDetails.destination}</span>
                      </div>
                    </div>
                  </div>

                  {/* Lower Pass (Passenger and Seat information) */}
                  <div className="p-4 pt-5 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs border-b border-blue-950 pb-5">
                    <div className="col-span-2">
                      <span className="text-[9px] text-blue-300 uppercase tracking-wide block">Pasajero</span>
                      <span className="font-bold text-white uppercase text-sm truncate block">{boardingPassDetails.passenger}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-blue-300 uppercase tracking-wide block">Fecha</span>
                      <span className="font-bold text-white block">{boardingPassDetails.date}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-blue-300 uppercase tracking-wide block">Código</span>
                      <span className="font-bold text-[#8EC5FF] font-mono block">{boardingPassDetails.code}</span>
                    </div>

                    <div>
                      <span className="text-[9px] text-blue-300 uppercase tracking-wide block">Sala</span>
                      <span className="font-black text-white block">{boardingPassDetails.gate}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-blue-300 uppercase tracking-wide block">Asiento</span>
                      <span className="font-black text-white font-mono block">{boardingPassDetails.seat}</span>
                    </div>
                    <div className="col-span-2 text-right self-center">
                      <span className="text-[9px] text-emerald-400 uppercase tracking-wider font-bold block">PAGO CONFIRMADO</span>
                      <span className="text-sm font-black text-white block">${boardingPassDetails.pricePaid} USD</span>
                    </div>
                  </div>

                  {/* Barcode/QR scan strip */}
                  <div className="bg-slate-900/60 p-4 flex items-center justify-between gap-4">
                    <div className="text-left font-mono text-[8px] text-slate-400 space-y-0.5">
                      <p>VIAJASEGUROLV DIGITAL CARRIER</p>
                      <p>SOPORTE: contacto@viajasegurolv.com</p>
                      <p className="font-bold text-slate-300">COMPRADO VÍA: {boardingPassDetails.method}</p>
                    </div>
                    
                    {/* Simulated barcode graphic */}
                    <div className="h-10 bg-white flex items-center justify-around px-2 py-1 rounded w-36 shrink-0 shadow">
                      {[1, 3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1, 3, 1, 2].map((w, i) => (
                        <div
                          key={i}
                          className="bg-black h-full"
                          style={{ width: `${w * 1.5}px` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Ticket action buttons */}
                <div className="flex flex-wrap justify-center gap-2.5 pt-2">
                  <button
                    onClick={() => {
                      alert("Pase de abordar guardado en descargas (simulado) exitosamente.");
                    }}
                    className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold py-2 px-4 rounded-xl transition shadow"
                  >
                    <Download className="w-4 h-4" />
                    Descargar Ticket PDF
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold py-2 px-4 rounded-xl transition shadow border border-slate-200"
                  >
                    <Printer className="w-4 h-4" />
                    Imprimir Pase
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Footer Controls (not shown on completion step 4) */}
          {step < 4 && (
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <div>
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="flex items-center gap-1.5 text-slate-600 hover:text-slate-950 text-xs font-semibold px-2 py-1.5 transition"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Atrás
                  </button>
                ) : (
                  <span className="text-slate-400 text-xs">Paso 1 de 3</span>
                )}
              </div>

              <div>
                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    disabled={step === 1 ? !isStep1Valid() : !isStep2Valid()}
                    className={`flex items-center gap-1 bg-[#00E1D9] hover:bg-[#00C4BC] text-[#2E3033] text-xs font-extrabold py-2.5 px-5 rounded-xl transition shadow-md ${
                      (step === 1 ? !isStep1Valid() : !isStep2Valid())
                        ? "opacity-50 cursor-not-allowed bg-slate-300"
                        : ""
                    }`}
                  >
                    <span>Siguiente</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handlePurchase}
                    disabled={!isStep3Valid() || isProcessing}
                    className={`flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-extrabold py-2.5 px-6 rounded-xl transition shadow-md shadow-emerald-100 ${
                      (!isStep3Valid() || isProcessing)
                        ? "opacity-50 cursor-not-allowed bg-slate-300"
                        : ""
                    }`}
                  >
                    {isProcessing ? (
                      <>
                        <span className="w-3.5 h-3.5 rounded-full border-2 border-white border-t-transparent animate-spin mr-1.5" />
                        <span>Validando Pago...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-4 h-4" />
                        <span>Confirmar Compra Virtual</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
