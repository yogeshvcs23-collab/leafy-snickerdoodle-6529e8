import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Candle } from "@/components/Candle";
import { Confetti } from "@/components/Confetti";
import { playBlast, playCandleLight, vibrate } from "@/lib/feedback";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Birthday Surprise 🎂" },
      { name: "description", content: "Tap the candle to begin the birthday surprise." },
    ],
  }),
  component: Index,
});

function Index() {
  const [lit, setLit] = useState(false);
  const navigate = useNavigate();

  return (
    <div
      className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center px-6 transition-colors duration-1000"
      style={{
        background: lit
          ? "radial-gradient(ellipse at center, #3a1f0a 0%, #1a0a02 60%, #000 100%)"
          : "#000",
      }}
    >
      {!lit && (
        <p className="absolute top-16 text-stone-400 text-sm tracking-wide animate-pulse">
          மெழுகுவர்த்தியை தட்டுங்கள்
        </p>
      )}

      {lit && (
        <h1
          className="absolute top-20 text-3xl font-bold text-center px-4"
          style={{
            background: "linear-gradient(135deg, #ffd166, #ff8a3d)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            animation: "fade-in 0.8s ease-out",
          }}
        >
          🎂 Happy Birthday!
        </h1>
      )}

      {lit && <Confetti count={48} />}

      <Candle
        lit={lit}
        onClick={() => {
          if (lit) return;
          setLit(true);
          playCandleLight();
          vibrate([15, 40, 80]);
          // Blast + flowers shortly after the candle ignites
          setTimeout(() => {
            playBlast();
            vibrate([30, 50, 30, 50, 80]);
          }, 350);
        }}
      />

      {lit && (
        <button
          onClick={() => navigate({ to: "/name" })}
          className="absolute bottom-16 px-8 py-3 rounded-full font-semibold text-stone-900 shadow-xl"
          style={{
            background: "linear-gradient(135deg, #ffd166, #ffb347)",
            animation: "fade-in 0.6s ease-out 1.5s both",
          }}
        >
          Continue →
        </button>
      )}
    </div>
  );
}
