import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useBirthday } from "@/context/BirthdayContext";

export const Route = createFileRoute("/name")({
  head: () => ({
    meta: [{ title: "உங்க பேரு என்ன?" }],
  }),
  component: NamePage,
});

function NamePage() {
  const { name, setName } = useBirthday();
  const [value, setValue] = useState(name);
  const navigate = useNavigate();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    setName(trimmed);
    navigate({ to: "/quiz" });
  };

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center px-6"
      style={{
        background:
          "radial-gradient(ellipse at top, #3a1f0a 0%, #1a0a02 60%, #000 100%)",
      }}
    >
      <div className="w-full max-w-sm text-center space-y-8 animate-fade-in">
        <div className="text-6xl">🎈</div>
        <h1
          className="text-3xl font-bold"
          style={{
            background: "linear-gradient(135deg, #ffd166, #ff8a3d)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          உங்க பேரு என்ன?
        </h1>
        <p className="text-stone-400 text-sm">Tell us your name to continue</p>

        <form onSubmit={submit} className="space-y-4">
          <Input
            autoFocus
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Your name"
            className="h-14 text-center text-lg bg-stone-900/60 border-stone-700 text-stone-100 placeholder:text-stone-500"
          />
          <Button
            type="submit"
            disabled={!value.trim()}
            className="w-full h-14 text-base font-semibold text-stone-900 border-0"
            style={{
              background: "linear-gradient(135deg, #ffd166, #ffb347)",
            }}
          >
            Continue →
          </Button>
        </form>
      </div>
    </div>
  );
}
