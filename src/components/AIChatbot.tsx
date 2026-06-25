import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, X, Sparkles, SendHorizontal } from "lucide-react";
import { ChatMessage } from "../types";

interface AIChatbotProps {
  t: (key: string) => string;
}

// Logo icon matching the brand image
export function LogoIcon({ className = "w-8 h-8", whiteRight = false }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Left curved wing - Cyan */}
      <path
        d="M20 25C20 25 32 68 50 80C34 74 24 50 20 25Z"
        fill="#00E1D9"
      />
      {/* Right curved wing - Dark Charcoal or White */}
      <path
        d="M50 80C68 68 80 25 80 25C76 50 66 74 50 80Z"
        fill={whiteRight ? "#FFFFFF" : "#2E3033"}
      />
    </svg>
  );
}

export default function AIChatbot({ t }: AIChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showPromoBubble, setShowPromoBubble] = useState(true);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "model",
      content: "¡Hola! Soy tu **Asistente de Viaje Inteligente** de **viajes y viajes**. 🌎✈️\n\n¿A qué rincón del planeta te gustaría escapar hoy? Puedo ofrecerte itinerarios de Japón, París o Dubái, o calcular tu presupuesto en segundos.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const presets = [
    { label: "✈️ Tour Japón", text: "¿Qué incluye el tour Japón Premium y cuál es su precio?" },
    { label: "🗺️ Europa Clásica", text: "¿Cuál es el itinerario de Europa Clásica?" },
    { label: "💳 Pago Seguro", text: "¿Qué métodos de pago virtuales aceptan y cómo obtengo mi pase?" },
    { label: "🛡️ Asistencia", text: "¿Qué cubre la asistencia internacional al viajero?" },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMessage: ChatMessage = { role: "user", content: textToSend };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [...messages, userMessage],
        }),
      });

      const data = await response.json();
      if (response.ok && data.content) {
        setMessages((prev) => [...prev, { role: "model", content: data.content }]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "model",
            content: "Lo siento, en este momento tengo problemas para conectar. Puedes contactarnos por WhatsApp al **+57 3232376999** para darte atención personalizada inmediata. 📲",
          },
        ]);
      }
    } catch (err) {
      console.error("Chatbot API Error:", err);
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          content: "Oops, ocurrió un error al procesar tu consulta con nuestra IA. ¡Intenta de nuevo en unos momentos o escríbenos por WhatsApp!",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const formatMarkdown = (text: string) => {
    return text.split("\n").map((line, i) => {
      const boldRegex = /\*\*(.*?)\*\*/g;
      const parts = [];
      let lastIndex = 0;
      let match;

      while ((match = boldRegex.exec(line)) !== null) {
        if (match.index > lastIndex) {
          parts.push(line.substring(lastIndex, match.index));
        }
        parts.push(
          <strong key={match.index} className="font-extrabold text-[#00A8A2] dark:text-[#00E1D9]">
            {match[1]}
          </strong>
        );
        lastIndex = boldRegex.lastIndex;
      }

      if (lastIndex < line.length) {
        parts.push(line.substring(lastIndex));
      }

      return (
        <p key={i} className="min-h-[1.25rem] leading-relaxed">
          {parts.length > 0 ? parts : line}
        </p>
      );
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 font-sans">
      {/* PROMOTIONAL SPEECH BUBBLE (Matches exactly the screenshot!) */}
      {showPromoBubble && !isOpen && (
        <div className="absolute bottom-16 right-0 mb-2 w-[310px] bg-white rounded-2xl p-4 shadow-xl border-2 border-[#00E1D9] text-slate-800 animate-fade-in flex flex-col gap-2 z-50">
          {/* Speech bubble tail pointer */}
          <div className="absolute bottom-[-10px] right-6 w-4 h-4 bg-white border-r-2 border-b-2 border-[#00E1D9] transform rotate-45" />
          
          {/* Header row */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              <LogoIcon className="w-6 h-6 shrink-0" />
              <span className="font-bold text-xs text-slate-900">viajes y viajes</span>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowPromoBubble(false);
              }}
              className="text-slate-400 hover:text-slate-600 p-0.5 rounded-full hover:bg-slate-100 transition"
              title="Cerrar saludo"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Content */}
          <p className="text-[11px] text-slate-600 leading-relaxed font-medium">
            ¡Hola! Si deseas más información, escríbenos. Uno de nuestros especialistas te atenderá.
          </p>
        </div>
      )}

      {/* Floating Toggle Button (Vibrant Cyan circular button from screenshot) */}
      {!isOpen && (
        <button
          onClick={() => {
            setIsOpen(true);
            setShowPromoBubble(false);
          }}
          className="w-14 h-14 rounded-full bg-[#00E1D9] hover:bg-[#00C4BC] text-[#2E3033] flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all duration-300 relative group border-2 border-white"
          id="chat-toggle-btn"
        >
          {/* Beautiful custom document message icon inside the cyan bubble */}
          <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#2E3033]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <line x1="9" y1="9" x2="15" y2="9" />
            <line x1="9" y1="13" x2="15" y2="13" />
            <line x1="9" y1="17" x2="13" y2="17" />
          </svg>
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
          </span>
          {/* Hover tooltip */}
          <span className="absolute right-16 bg-[#2E3033] text-white text-xs font-bold py-1.5 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none shadow-md">
            {t("chatTooltip") || "Asistente viajes y viajes"}
          </span>
        </button>
      )}

      {/* Expanded Chat Dialog */}
      {isOpen && (
        <div className="w-[340px] sm:w-[380px] h-[520px] bg-white rounded-2xl shadow-2xl border border-slate-100 flex flex-col overflow-hidden animate-fade-in">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#2E3033] to-[#45494E] p-4 text-white flex items-center justify-between shadow-md border-b-2 border-[#00E1D9]">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                <LogoIcon className="w-5 h-5" whiteRight={true} />
              </div>
              <div>
                <h4 className="text-sm font-bold flex items-center gap-1">
                  viajes y viajes IA <Sparkles className="w-3.5 h-3.5 text-[#00E1D9] animate-bounce" />
                </h4>
                <p className="text-[10px] text-slate-300">Asistencia Inteligente 24/7</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-7 h-7 rounded-full hover:bg-white/10 flex items-center justify-center text-white transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages list */}
          <div className="flex-1 overflow-y-auto p-4 bg-slate-50 space-y-4">
            {messages.map((m, idx) => {
              const isUser = m.role === "user";
              return (
                <div
                  key={idx}
                  className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed ${
                      isUser
                        ? "bg-[#00E1D9] text-[#2E3033] font-bold rounded-tr-none shadow-md"
                        : "bg-white text-slate-800 rounded-tl-none border border-slate-100 shadow-sm"
                    }`}
                  >
                    {isUser ? m.content : formatMarkdown(m.content)}
                  </div>
                </div>
              );
            })}

            {/* Simulated typing loading dots */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-100 rounded-2xl rounded-tl-none p-3 shadow-sm flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00E1D9] animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00E1D9] animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00E1D9] animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Option Presets */}
          <div className="bg-slate-100/60 p-2 border-t border-slate-100 flex gap-1.5 overflow-x-auto scrollbar-none">
            {presets.map((p, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSend(p.text)}
                disabled={isLoading}
                className="bg-white border border-slate-200 hover:border-[#00E1D9] text-slate-700 hover:text-slate-900 text-[10px] font-semibold py-1 px-2.5 rounded-full whitespace-nowrap shrink-0 transition"
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* TextInput Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
            className="p-3 bg-white border-t border-slate-100 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
              placeholder={t("chatPlaceholder") || "Pregunta sobre Japón, París, métodos de pago..."}
              className="flex-1 bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-2 text-xs focus:ring-[#00E1D9] focus:border-[#00E1D9]"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="w-8 h-8 rounded-xl bg-[#00E1D9] text-[#2E3033] flex items-center justify-center hover:bg-[#00C4BC] transition active:scale-95 disabled:bg-slate-100 disabled:text-slate-400 shrink-0"
            >
              <SendHorizontal className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
