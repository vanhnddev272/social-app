"use client";
import { useEffect, useRef, useState } from "react";

type Ripple = { id: number; x: number; y: number };

export default function CursorRipple({
  size = 160, // ripple diameter (px)
  duration = 600, // duration of one ripple (ms)
  maxRipples = 12, // limit number of concurrent ripples
  colors = ["#0a54ff", "#20d2ff"], // blue -> cyan gradient
}: {
  size?: number;
  duration?: number;
  maxRipples?: number;
  colors?: [string, string];
}) {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const idRef = useRef(0);
  const reduce =
    typeof window !== "undefined"
      ? window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
      : false;

  useEffect(() => {
    if (reduce) return;

    const onUp = (e: PointerEvent) => {
      // Use clientX/Y with position: fixed to anchor to viewport
      const x = e.clientX;
      const y = e.clientY;
      const id = ++idRef.current;

      setRipples((r) => {
        const next = [...r, { id, x, y }];
        // Keep list size manageable
        return next.length > maxRipples
          ? next.slice(next.length - maxRipples)
          : next;
      });

      // Remove ripple after duration
      window.setTimeout(() => {
        setRipples((r) => r.filter((it) => it.id !== id));
      }, duration + 50);
    };

    window.addEventListener("pointerup", onUp, { passive: true });
    return () => window.removeEventListener("pointerup", onUp);
  }, [duration, maxRipples, reduce]);

  // Use inline styles for colors & timing to avoid separate CSS file
  return (
    <>
      {ripples.map(({ id, x, y }) => (
        <span
          key={id}
          aria-hidden
          style={{
            position: "fixed",
            left: x,
            top: y,
            width: size,
            height: size,
            transform: "translate(-50%,-50%) scale(0)",
            borderRadius: "9999px",
            pointerEvents: "none",
            // Subtle radial gradient + halo for natural blending
            background: `radial-gradient(circle at center,
              ${hexA(colors[1], 0.7)} 0%,
              ${hexA(colors[0], 0.5)} 42%,
              ${hexA(colors[0], 0.0)} 70%)`,
            boxShadow: `
              0 0 0 3px ${hexA(colors[1], 0.55)},
              0 0 0 8px ${hexA(colors[1], 0.12)},
              0 10px 40px ${hexA(colors[1], 0.35)}
            `,
            animation: `ripple ${duration}ms ease-out forwards`,
            mixBlendMode: "normal",
            zIndex: 9999,
          }}
        />
      ))}
      <style jsx>{`
        @keyframes ripple {
          from {
            transform: translate(-50%, -50%) scale(0);
            opacity: 1;
          }
          to {
            transform: translate(-50%, -50%) scale(1.2);
            opacity: 0;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          *[aria-hidden="true"] {
            animation: none !important;
            opacity: 0 !important;
          }
        }
      `}</style>
    </>
  );
}

// Helper: Add alpha channel to hex color
function hexA(hex: string, alpha: number) {
  // Convert "#RRGGBB" to "rgba(r,g,b,a)"
  const m = hex.replace("#", "");
  const r = parseInt(m.slice(0, 2), 16);
  const g = parseInt(m.slice(2, 4), 16);
  const b = parseInt(m.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
