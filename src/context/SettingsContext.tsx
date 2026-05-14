import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Settings = {
  sound: boolean;
  haptic: boolean;
  setSound: (v: boolean) => void;
  setHaptic: (v: boolean) => void;
};

const KEY = "birthday-settings-v1";
const Ctx = createContext<Settings | null>(null);

let cache = { sound: true, haptic: true };
export const getSettings = () => cache;

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [sound, setSoundState] = useState(true);
  const [haptic, setHapticState] = useState(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const p = JSON.parse(raw);
        setSoundState(p.sound ?? true);
        setHapticState(p.haptic ?? true);
      }
    } catch {}
  }, []);

  useEffect(() => {
    cache = { sound, haptic };
    try {
      localStorage.setItem(KEY, JSON.stringify({ sound, haptic }));
    } catch {}
  }, [sound, haptic]);

  return (
    <Ctx.Provider
      value={{ sound, haptic, setSound: setSoundState, setHaptic: setHapticState }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useSettings() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useSettings must be used inside SettingsProvider");
  return v;
}
