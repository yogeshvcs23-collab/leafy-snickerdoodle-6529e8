import { createFileRoute, useNavigate, Navigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useBirthday } from "@/context/BirthdayContext";

export const Route = createFileRoute("/summary")({
  head: () => ({ meta: [{ title: "Your Birthday Summary 🎂" }] }),
  component: SummaryPage,
});

function SummaryPage() {
  const { name, answers, reset } = useBirthday();
  const navigate = useNavigate();

  if (!name || answers.length === 0) return <Navigate to="/" />;

  const restart = () => {
    reset();
    navigate({ to: "/" });
  };

  return (
    <div
      className="min-h-screen w-full px-6 py-10"
      style={{
        background:
          "radial-gradient(ellipse at top, #3a1f0a 0%, #1a0a02 60%, #000 100%)",
      }}
    >
      <div className="w-full max-w-sm mx-auto">
        <div className="text-center space-y-3 animate-fade-in">
          <div className="text-6xl">🎂</div>
          <h1
            className="text-3xl font-bold"
            style={{
              background: "linear-gradient(135deg, #ffd166, #ff8a3d)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Happy Birthday,
            <br />
            {name}!
          </h1>
          <p className="text-stone-400 text-sm">Here's your birthday quiz recap</p>
        </div>

        <div className="mt-10 space-y-3">
          {answers.map((a, i) => (
            <div
              key={i}
              className="rounded-2xl bg-stone-900/60 border border-stone-700 p-4 animate-fade-in"
              style={{ animationDelay: `${i * 80}ms`, animationFillMode: "both" }}
            >
              <p className="text-xs text-stone-500 uppercase tracking-wider">
                Q{i + 1}
              </p>
              <p className="mt-1 text-stone-300 text-sm">{a.question}</p>
              <p className="mt-2 text-amber-300 font-semibold">{a.answer}</p>
            </div>
          ))}
        </div>

        <Button
          onClick={restart}
          className="mt-10 w-full h-14 text-base font-semibold text-stone-900 border-0"
          style={{ background: "linear-gradient(135deg, #ffd166, #ffb347)" }}
        >
          Start Over 🎉
        </Button>
      </div>
    </div>
  );
}
