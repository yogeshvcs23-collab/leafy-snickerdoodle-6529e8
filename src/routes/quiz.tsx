import { createFileRoute, useNavigate, Navigate } from "@tanstack/react-router";
import { useState } from "react";
import { useBirthday } from "@/context/BirthdayContext";
import { QUIZ } from "@/data/quiz";
import { playTap, vibrate } from "@/lib/feedback";

export const Route = createFileRoute("/quiz")({
  head: () => ({ meta: [{ title: "Birthday Quiz 🎉" }] }),
  component: QuizPage,
});

function QuizPage() {
  const { name, setAnswer } = useBirthday();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);

  if (!name) return <Navigate to="/name" />;

  const current = QUIZ[step];

  const pick = (option: string) => {
    playTap();
    vibrate(20);
    setAnswer(step, { question: current.q, answer: option });
    if (step + 1 < QUIZ.length) {
      setStep(step + 1);
    } else {
      navigate({ to: "/summary" });
    }
  };

  return (
    <div
      className="min-h-screen w-full flex flex-col px-6 py-10"
      style={{
        background:
          "radial-gradient(ellipse at top, #3a1f0a 0%, #1a0a02 60%, #000 100%)",
      }}
    >
      <div className="w-full max-w-sm mx-auto flex-1 flex flex-col">
        <p className="text-stone-400 text-sm">Hi {name}! 🎉</p>

        {/* Progress */}
        <div className="flex gap-2 mt-4">
          {QUIZ.map((_, i) => (
            <div
              key={i}
              className="h-1.5 flex-1 rounded-full transition-colors"
              style={{
                background:
                  i <= step
                    ? "linear-gradient(90deg, #ffd166, #ff8a3d)"
                    : "rgba(255,255,255,0.1)",
              }}
            />
          ))}
        </div>

        <div key={step} className="mt-12 animate-fade-in flex-1 flex flex-col">
          <p className="text-stone-500 text-xs uppercase tracking-widest">
            Question {step + 1} of {QUIZ.length}
          </p>
          <h2 className="mt-3 text-2xl font-bold text-stone-100 leading-snug">
            {current.q}
          </h2>

          <div className="mt-8 space-y-3">
            {current.options.map((opt) => (
              <button
                key={opt}
                onClick={() => pick(opt)}
                className="w-full text-left px-5 py-4 rounded-2xl bg-stone-900/60 border border-stone-700 text-stone-100 text-base font-medium hover:border-amber-400/60 active:scale-[0.98] transition"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
