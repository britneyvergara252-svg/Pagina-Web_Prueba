import React, { useEffect, useRef } from "react";

interface Bubble {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  decay: number;
}

export default function BubbleTrail() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let bubbles: Bubble[] = [];
    let mouse = { x: -100, y: -100, active: false };

    // Fit canvas to window size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Track mouse position
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;

      // Create a few bubbles on movement
      createBubbles(e.clientX, e.clientY, 2);
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const createBubbles = (x: number, y: number, count: number) => {
      const colors = [
        "rgba(0, 225, 217, 0.6)",   // brand-cyan #00E1D9
        "rgba(0, 196, 188, 0.4)",   // brand-cyan darker
        "rgba(142, 197, 255, 0.3)", // soft highlight
        "rgba(255, 255, 255, 0.7)", // pure white highlights
      ];

      for (let i = 0; i < count; i++) {
        const radius = Math.random() * 8 + 4; // 4px to 12px
        const color = colors[Math.floor(Math.random() * colors.length)];
        bubbles.push({
          x: x + (Math.random() * 16 - 8),
          y: y + (Math.random() * 16 - 8),
          vx: Math.random() * 2 - 1, // subtle horizontal drift
          vy: -(Math.random() * 1.5 + 0.5), // rise upwards
          radius,
          color,
          alpha: 1.0,
          decay: Math.random() * 0.015 + 0.01, // fade speed
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    // Render loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Keep bubbles count reasonable
      if (bubbles.length > 200) {
        bubbles = bubbles.slice(bubbles.length - 200);
      }

      // Update and draw bubbles
      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        b.x += b.vx;
        b.y += b.vy;
        b.alpha -= b.decay;

        // Draw bubble
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        
        // Dynamic gradient for premium look
        ctx.fillStyle = b.color.replace(/[\d.]+\)$/, `${b.alpha})`);
        ctx.fill();

        // Draw a tiny white gloss dot to look like a realistic bubble
        ctx.beginPath();
        ctx.arc(b.x - b.radius * 0.3, b.y - b.radius * 0.3, b.radius * 0.15, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${b.alpha * 0.8})`;
        ctx.fill();

        // Remove dead bubbles
        if (b.alpha <= 0 || b.y < -50 || b.x < -50 || b.x > canvas.width + 50) {
          bubbles.splice(i, 1);
        }
      }

      // If mouse is idle but active, spawn some occasional bubbles for dynamic look
      if (mouse.active && Math.random() < 0.15) {
        createBubbles(mouse.x, mouse.y, 1);
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="cursor-bubble-canvas"
      className="pointer-events-none fixed inset-0 z-50 w-full h-full"
      style={{ mixBlendMode: "screen" }}
    />
  );
}
