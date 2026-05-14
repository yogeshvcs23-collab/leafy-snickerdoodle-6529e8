import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type QuizAnswer = { question: string; answer: string };

type BirthdayState = {
  name: string;
  setName: (n: string) => void;
  answers: QuizAnswer[];
  setAnswer: (index: number, a: QuizAnswer) => void;
  reset: () => void;
};

const Ctx = createContext<BirthdayState | null>(null);

const STORAGE_KEY = "birthday-state-v1";

export function BirthdayProvider({ children }: { children: ReactNode }) {
  const [name, setNameState] = useState("");
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setNameState(parsed.name ?? "");
        setAnswers(parsed.answers ?? []);
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ name, answers }));
    } catch {}
  }, [name, answers]);

  const setName = (n: string) => setNameState(n);
  const setAnswer = (index: number, a: QuizAnswer) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[index] = a;
      return next;
    });
  };
  const reset = () => {
    setNameState("");
    setAnswers([]);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {}
  };

  return (
    <Ctx.Provider value={{ name, setName, answers, setAnswer, reset }}>
      {children}
    </Ctx.Provider>
  );
}

export function useBirthday() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useBirthday must be used inside BirthdayProvider");
  return v;
}
