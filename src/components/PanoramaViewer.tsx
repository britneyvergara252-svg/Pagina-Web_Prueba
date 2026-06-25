import React, { useState, useRef, useEffect } from "react";
import { Compass, RotateCw, Sparkles, HelpCircle, Eye } from "lucide-react";

interface PanoScene {
  id: string;
  name: string;
  image: string;
  location: string;
  description: string;
  hotspots: {
    title: string;
    description: string;
    x: number; // percentage width
    y: number; // percentage height
  }[];
}

const SCENES: PanoScene[] = [
  {
    id: "japan",
    name: "Japón (Kyoto)",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=2400&q=80",
    location: "Pagoda Yasaka, Kyoto",
    description: "Una de las vistas más icónicas del Japón tradicional con templos históricos y cerezos en flor.",
    hotspots: [
      {
        title: "Pagoda Yasaka",
        description: "Templo budista de 5 pisos que vigila las pintorescas calles empedradas de Higashiyama.",
        x: 45,
        y: 40,
      },
      {
        title: "Calle Higashiyama",
        description: "Calle histórica restaurada que recrea la atmósfera feudal de la era Edo con casas de té de madera.",
        x: 25,
        y: 75,
      },
      {
        title: "Monte Fuji de Fondo",
        description: "Símbolo espiritual de Japón, visible a la distancia en días despejados de invierno.",
        x: 75,
        y: 20,
      }
    ]
  },
  {
    id: "paris",
    name: "Francia (París)",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=2400&q=80",
    location: "Torre Eiffel & Río Sena",
    description: "Siente el romanticismo de la ciudad luz paseando virtualmente a orillas del Sena.",
    hotspots: [
      {
        title: "Torre Eiffel",
        description: "Maravilla de hierro forjado de 330 metros de altura erigida para la Exposición Universal de 1889.",
        x: 52,
        y: 35,
      },
      {
        title: "Río Sena",
        description: "Vía fluvial principal que divide París y sirve como escenario de cruceros románticos al atardecer.",
        x: 30,
        y: 80,
      },
      {
        title: "Trocadero",
        description: "Terrazas y jardines espectaculares al otro lado del río con las mejores vistas fotográficas de la torre.",
        x: 72,
        y: 55,
      }
    ]
  },
  {
    id: "dubai",
    name: "Dubái (Marina)",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=2400&q=80",
    location: "Dubai Marina Skyline",
    description: "La metrópolis del futuro, donde rascacielos descomunales se encuentran con aguas turquesas artificiales.",
    hotspots: [
      {
        title: "Burj Al Arab",
        description: "El hotel autoproclamado de 7 estrellas más lujoso del mundo con su famosa estructura en forma de vela.",
        x: 35,
        y: 45,
      },
      {
        title: "Rascacielos Marina",
        description: "La mayor concentración de torres residenciales superaltas de todo el planeta.",
        x: 62,
        y: 30,
      },
      {
        title: "Yates de Lujo",
        description: "Muelle de embarcaciones de millonarios y cruceros chárter de aventura por el Golfo Pérsico.",
        x: 18,
        y: 78,
      }
    ]
  }
];

interface PanoramaViewerProps {
  t: (key: string) => string;
}

export default function PanoramaViewer({ t }: PanoramaViewerProps) {
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const [bgOffset, setBgOffset] = useState(50); // percentage (0 to 100)
  const [activeHotspot, setActiveHotspot] = useState<{ title: string; description: string } | null>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const startOffset = useRef(50);
  const scene = SCENES[currentSceneIndex];

  // Dragging handlers for horizontal tilt simulation
  const handleStart = (clientX: number) => {
    isDragging.current = true;
    startX.current = clientX;
    startOffset.current = bgOffset;
    setActiveHotspot(null);
  };

  const handleMove = (clientX: number) => {
    if (!isDragging.current) return;
    const deltaX = clientX - startX.current;
    
    // Sensitivity factor
    const sensitivity = 0.08;
    let nextOffset = startOffset.current - deltaX * sensitivity;
    
    // Clamp between 0% and 100%
    if (nextOffset < 0) nextOffset = 0;
    if (nextOffset > 100) nextOffset = 100;
    
    setBgOffset(nextOffset);
  };

  const handleEnd = () => {
    isDragging.current = false;
  };

  // Attach mouse and touch events
  const onMouseDown = (e: React.MouseEvent) => handleStart(e.clientX);
  const onTouchStart = (e: React.TouchEvent) => handleStart(e.touches[0].clientX);

  useEffect(() => {
    const handleGlobalMove = (e: MouseEvent) => handleMove(e.clientX);
    const handleGlobalTouchMove = (e: TouchEvent) => handleMove(e.touches[0].clientX);
    const handleGlobalEnd = () => handleEnd();

    window.addEventListener("mousemove", handleGlobalMove);
    window.addEventListener("mouseup", handleGlobalEnd);
    window.addEventListener("touchmove", handleGlobalTouchMove);
    window.addEventListener("touchend", handleGlobalEnd);

    return () => {
      window.removeEventListener("mousemove", handleGlobalMove);
      window.removeEventListener("mouseup", handleGlobalEnd);
      window.removeEventListener("touchmove", handleGlobalTouchMove);
      window.removeEventListener("touchend", handleGlobalEnd);
    };
  }, [bgOffset]);

  // Calculate coordinates for hotspots based on horizontal bgOffset
  const getHotspotStyle = (hsX: number, hsY: number) => {
    const visualShift = (50 - bgOffset) * 0.4; // shift multiplier
    const finalX = hsX + visualShift;
    return {
      left: `${finalX}%`,
      top: `${hsY}%`,
      transform: "translate(-50%, -50%)",
    };
  };

  return (
    <div className="bg-[#1A1C1E] rounded-3xl overflow-hidden border border-slate-800 shadow-xl p-4 md:p-6 text-white font-sans">
      {/* Title section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-xl md:text-2xl font-bold flex items-center gap-2">
            <span className="text-2xl">📸</span> {t("panoTitle") || "Galería 360° Interactiva"}
          </h3>
          <p className="text-xs md:text-sm text-slate-300 mt-1">
            {t("panoSub") || "Arrastra horizontalmente con tu cursor para simular el giro de cámara en el destino."}
          </p>
        </div>
        
        {/* Navigation buttons */}
        <div className="flex flex-wrap gap-2">
          {SCENES.map((sc, idx) => (
            <button
              key={sc.id}
              onClick={() => {
                setCurrentSceneIndex(idx);
                setBgOffset(50);
                setActiveHotspot(null);
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
                currentSceneIndex === idx
                  ? "bg-[#00E1D9] text-[#2E3033] shadow-md shadow-slate-900"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"
              }`}
            >
              {sc.name.split(" ")[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Main Panoramic Interactive Viewport */}
      <div 
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
        className="relative w-full aspect-[21/9] md:aspect-[3/1] bg-[#121315] rounded-2xl overflow-hidden border border-slate-800 shadow-inner select-none cursor-grab active:cursor-grabbing"
      >
        {/* Wide Scenic Panoramic Background */}
        <div
          className="absolute inset-0 w-[150%] h-full transition-all duration-75 pointer-events-none"
          style={{
            backgroundImage: `url(${scene.image})`,
            backgroundSize: "cover",
            backgroundPosition: `${bgOffset}% center`,
            filter: "brightness(0.9) contrast(1.05)",
          }}
        />

        {/* Cinematic dark gradients on edges */}
        <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-black/50 to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black/50 to-transparent pointer-events-none" />

        {/* Hotspots layer (compensated coordinates) */}
        <div className="absolute inset-0">
          {scene.hotspots.map((hs, i) => {
            const style = getHotspotStyle(hs.x, hs.y);
            const isOutside = parseFloat(style.left) < 5 || parseFloat(style.left) > 95;
            if (isOutside) return null; // hide hotspots shifted off-screen

            return (
              <div
                key={i}
                className="absolute z-10"
                style={style}
              >
                {/* Hotspot Pulsing Pin */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveHotspot(hs);
                  }}
                  className="w-7 h-7 rounded-full bg-[#00E1D9] hover:bg-[#00C4BC] hover:scale-110 border-2 border-[#2E3033] flex items-center justify-center shadow-lg transition-transform animate-bounce"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#2E3033] animate-pulse" />
                  <span className="absolute inset-0 rounded-full border border-[#00E1D9] animate-ping opacity-60" />
                </button>
                <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-slate-950/80 backdrop-blur-md text-[10px] py-0.5 px-2 rounded-md border border-slate-700 font-bold whitespace-nowrap shadow-md pointer-events-none">
                  {hs.title}
                </div>
              </div>
            );
          })}
        </div>

        {/* Drag Helper Center Overlay (Fades out when dragged first time) */}
        {bgOffset === 50 && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/25 pointer-events-none">
            <div className="flex flex-col items-center text-center p-4 bg-slate-950/80 backdrop-blur rounded-xl border border-slate-800/60 max-w-xs animate-pulse">
              <RotateCw className="w-6 h-6 text-[#00E1D9] mb-2" />
              <p className="text-xs font-semibold">{t("dragHint") || "Arrastra para girar la vista"}</p>
            </div>
          </div>
        )}

        {/* Compass & HUD Indicator overlay */}
        <div className="absolute top-3 left-3 bg-slate-950/70 backdrop-blur-md rounded-full px-3 py-1 flex items-center gap-2 text-[10px] font-bold border border-slate-800 pointer-events-none shadow-md">
          <Compass className="w-3.5 h-3.5 text-[#00E1D9] animate-spin-slow" style={{ transform: `rotate(${(bgOffset - 50) * 1.8}deg)` }} />
          <span>{scene.location}</span>
        </div>

        {/* Angle HUD text */}
        <div className="absolute top-3 right-3 bg-slate-950/70 backdrop-blur-md rounded-full px-2.5 py-1 text-[9px] font-mono border border-slate-800 pointer-events-none shadow-md">
          AZIMUTH: {Math.round((bgOffset - 50) * 3.6)}°
        </div>
      </div>

      {/* Info Popover Description & Selected Hotspot */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
        {/* Scene description */}
        <div className="md:col-span-1 bg-slate-800/60 border border-slate-700 rounded-xl p-3.5 text-xs">
          <div className="flex items-center gap-1 text-[#00E1D9] font-semibold mb-1 uppercase tracking-wide">
            <Eye className="w-3.5 h-3.5" />
            <span>{scene.name}</span>
          </div>
          <p className="text-slate-200 leading-relaxed font-light">{scene.description}</p>
        </div>

        {/* Selected hotspot information block */}
        <div className="md:col-span-2 min-h-[82px] bg-slate-800/40 border border-slate-700 rounded-xl p-3.5 text-xs flex flex-col justify-center">
          {activeHotspot ? (
            <div>
              <h4 className="text-[#00E1D9] font-bold mb-1 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                {activeHotspot.title}
              </h4>
              <p className="text-slate-300 leading-relaxed font-light">{activeHotspot.description}</p>
            </div>
          ) : (
            <div className="text-slate-400 text-center flex flex-col items-center justify-center py-2">
              <HelpCircle className="w-5 h-5 text-slate-600 mb-1" />
              <span>{t("selectSpotHint") || "Haz clic en los puntos brillantes para descubrir datos turísticos e historia."}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
