type Props = { lit: boolean; onClick?: () => void };

export function Candle({ lit, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Light the candle"
      className="relative flex flex-col items-center focus:outline-none active:scale-95 transition-transform"
    >
      {/* Glow halo */}
      <div
        className={`absolute -top-24 h-48 w-48 rounded-full blur-3xl transition-opacity duration-700 ${
          lit ? "opacity-90" : "opacity-0"
        }`}
        style={{ background: "var(--candle-glow)" }}
      />

      {/* Flame */}
      <div className="relative h-16 w-8 mb-1">
        {lit && (
          <>
            <div
              className="absolute left-1/2 -translate-x-1/2 bottom-0 h-14 w-6 rounded-full origin-bottom"
              style={{
                background:
                  "radial-gradient(circle at 50% 70%, #fff5b8 0%, #ffd166 40%, #ff8a3d 75%, transparent 100%)",
                animation: "flame-flicker 1.4s ease-in-out infinite",
                filter: "blur(0.5px)",
              }}
            />
            <div
              className="absolute left-1/2 -translate-x-1/2 bottom-1 h-8 w-3 rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 50% 60%, #ffffff 0%, #ffe28a 60%, transparent 100%)",
                animation: "flame-flicker 1.1s ease-in-out infinite reverse",
              }}
            />
          </>
        )}
        {/* Wick */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-0 h-2 w-0.5 bg-stone-800" />
      </div>

      {/* Candle body */}
      <div
        className="h-48 w-16 rounded-t-md rounded-b-sm shadow-2xl"
        style={{
          background:
            "linear-gradient(180deg, #fef3c7 0%, #fde68a 30%, #fbbf24 100%)",
          boxShadow: lit
            ? "0 0 40px rgba(255, 180, 80, 0.4), inset -6px 0 12px rgba(0,0,0,0.15)"
            : "inset -6px 0 12px rgba(0,0,0,0.25)",
        }}
      />
      {/* Holder */}
      <div className="h-3 w-24 rounded-b-lg bg-stone-700" />
    </button>
  );
}
