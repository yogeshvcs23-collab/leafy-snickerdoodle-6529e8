import { useState } from "react";
import { Settings as SettingsIcon } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useSettings } from "@/context/SettingsContext";

export function SettingsButton() {
  const { sound, haptic, setSound, setHaptic } = useSettings();
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          aria-label="Settings"
          className="fixed top-4 right-4 z-50 h-10 w-10 rounded-full bg-stone-900/70 border border-stone-700 text-stone-300 backdrop-blur flex items-center justify-center active:scale-95 transition"
        >
          <SettingsIcon className="h-5 w-5" />
        </button>
      </SheetTrigger>
      <SheetContent
        side="bottom"
        className="bg-stone-950 border-stone-800 text-stone-100 rounded-t-3xl"
      >
        <SheetHeader>
          <SheetTitle className="text-stone-100">Settings</SheetTitle>
        </SheetHeader>
        <div className="mt-6 space-y-5 pb-4">
          <Row
            id="sound"
            label="Sound"
            hint="Whoosh and tap effects"
            checked={sound}
            onChange={setSound}
          />
          <Row
            id="haptic"
            label="Haptic feedback"
            hint="Vibration on supported devices"
            checked={haptic}
            onChange={setHaptic}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
}

function Row({
  id,
  label,
  hint,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  hint: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl bg-stone-900/60 border border-stone-800 px-4 py-3">
      <div>
        <Label htmlFor={id} className="text-stone-100 text-base">
          {label}
        </Label>
        <p className="text-xs text-stone-500 mt-0.5">{hint}</p>
      </div>
      <Switch id={id} checked={checked} onCheckedChange={onChange} />
    </div>
  );
}
