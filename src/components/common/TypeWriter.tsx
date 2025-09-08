// TypeWriter.tsx
"use client";
import { useTypewriter } from "@/hooks/useTypeWriter";

export default function TypeWriter({
  words = ["Accelerating", "Building", "Scaling"],
  className = "",
  caret = "#16b7ff",
  gradient = ["#0a54ff", "#20d2ff"] as [string, string],
}) {
  const [text] = useTypewriter(words, { type: 55, del: 30, pause: 1500 });
  const grad: React.CSSProperties = {
    background: `linear-gradient(90deg, ${gradient[0]}, ${gradient[1]})`,
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    WebkitTextFillColor: "transparent",
  };
  return (
    <span
      className={`inline-flex items-center ${className}`}
      aria-label={words[0]}
    >
      <span style={grad}>{text}</span>
      <span
        aria-hidden
        style={{
          width: 2,
          height: "1em",
          marginLeft: 2,
          background: caret,
          animation: "blink .8s steps(1,end) infinite",
        }}
      />
      <style jsx>{`
        @keyframes blink {
          50% {
            opacity: 0;
          }
        }
      `}</style>
    </span>
  );
}
