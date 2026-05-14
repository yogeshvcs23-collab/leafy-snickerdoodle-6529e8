import { useMemo } from "react";

const EMOJIS = ["🌸", "🌺", "🌼", "🌷", "🎉", "🎊", "✨", "💖"];

export function Confetti({ count = 40 }: { count?: number }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 1.2,
        duration: 2.4 + Math.random() * 2.2,
        size: 18 + Math.random() * 18,
        rotate: Math.random() * 360,
        drift: (Math.random() - 0.5) * 80,
        emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
      })),
    [count]
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="absolute top-[-10%]"
          style={{
            left: `${p.left}%`,
            fontSize: `${p.size}px`,
            // CSS variables consumed by the keyframes
            ["--drift" as any]: `${p.drift}px`,
            ["--rot" as any]: `${p.rotate}deg`,
            animation: `confetti-fall ${p.duration}s ${p.delay}s linear forwards`,
          }}
        >
          {p.emoji}
        </span>
      ))}
    </div>
  );
}
