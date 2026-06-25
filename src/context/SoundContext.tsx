import React, { createContext, useContext, useEffect, useRef, useState } from "react";

interface SoundContextType {
  playClickSound: () => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  soundMode: "synthesized" | "hosted";
  setSoundMode: (mode: "synthesized" | "hosted") => void;
}

const SoundContext = createContext<SoundContextType | undefined>(undefined);

export function useSound() {
  const context = useContext(SoundContext);
  if (!context) {
    throw new Error("useSound must be used within a SoundProvider");
  }
  return context;
}

interface SoundProviderProps {
  children: React.ReactNode;
}

export function SoundProvider({ children }: SoundProviderProps) {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    const saved = localStorage.getItem("viajes_sound_enabled");
    return saved !== null ? saved === "true" : true;
  });

  const [soundMode, setSoundMode] = useState<"synthesized" | "hosted">(() => {
    const saved = localStorage.getItem("viajes_sound_mode");
    return (saved as "synthesized" | "hosted") || "synthesized";
  });

  // Preloaded Audio object for the hosted sound effect
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    localStorage.setItem("viajes_sound_enabled", String(soundEnabled));
  }, [soundEnabled]);

  useEffect(() => {
    localStorage.setItem("viajes_sound_mode", soundMode);
  }, [soundMode]);

  // Preload the hosted click sound effect on mount
  useEffect(() => {
    // Elegant, crisp button click sound hosted on a reliable CDN
    const audio = new Audio("https://cdn.jsdelivr.net/gh/IonDen/ion.sound@master/sounds/button_click_on.mp3");
    audio.volume = 0.12; // Extremely non-intrusive volume level
    audio.preload = "auto";
    audioRef.current = audio;
  }, []);

  // Synthesize a beautiful, high-end organic click using Web Audio API
  const playSynthesizedClick = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      
      const ctx = new AudioContextClass();
      
      // We use a high-pass frequency drop with a sine wave to make a premium, snappy tap sound
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      osc.type = "sine";
      
      const now = ctx.currentTime;
      // Start high (800Hz) and slide down quickly to (150Hz) within 50ms
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(150, now + 0.05);
      
      // Subtle 2% maximum volume decaying to 0.01%
      gainNode.gain.setValueAtTime(0.02, now);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
      
      osc.start(now);
      osc.stop(now + 0.05);
    } catch (error) {
      console.warn("Sound Context: Web Audio API synth failed", error);
    }
  };

  // Play the sound effect
  const playClickSound = () => {
    if (!soundEnabled) return;

    if (soundMode === "hosted" && audioRef.current) {
      // Clone node or reset time to allow rapid consecutive clicks without cutoffs
      const playPromise = audioRef.current.cloneNode(true) as HTMLAudioElement;
      playPromise.volume = 0.12;
      playPromise.play().catch((err) => {
        // Fallback to synthesis if browser blocks autoplay or CDN fails
        console.debug("Sound Context: Hosted audio blocked/failed, falling back to synthesis", err);
        playSynthesizedClick();
      });
    } else {
      // Default / synthesized mode
      playSynthesizedClick();
    }
  };

  // Automatically listen to all interactive clicks globally to play click sound automatically!
  useEffect(() => {
    const handleGlobalClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target) return;

      // Match button tags, elements with role="button", or common clickable selectors
      const clickableElement = target.closest(
        'button, [role="button"], a.btn, input[type="submit"], input[type="button"], .clickable-tab, .map-pin'
      );

      if (clickableElement) {
        playClickSound();
      }
    };

    // Use capturing phase (true) to ensure we hear clicks even if event propagation is stopped by some child elements
    document.addEventListener("click", handleGlobalClick, true);
    
    return () => {
      document.removeEventListener("click", handleGlobalClick, true);
    };
  }, [soundEnabled, soundMode]);

  return (
    <SoundContext.Provider
      value={{
        playClickSound,
        soundEnabled,
        setSoundEnabled,
        soundMode,
        setSoundMode,
      }}
    >
      {children}
    </SoundContext.Provider>
  );
}
