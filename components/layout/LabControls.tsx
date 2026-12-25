"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Volume2, VolumeX } from "lucide-react";
import {
  applyLabTheme,
  getStoredTheme,
  LAB_THEMES,
  type LabTheme,
} from "@/lib/lab-theme";
import { isSoundEnabled, setSoundEnabled } from "@/lib/lab-sound";

function subscribeTheme(onChange: () => void): () => void {
  window.addEventListener("lab:theme-change", onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener("lab:theme-change", onChange);
    window.removeEventListener("storage", onChange);
  };
}

function subscribeSound(onChange: () => void): () => void {
  window.addEventListener("lab:sound-change", onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener("lab:sound-change", onChange);
    window.removeEventListener("storage", onChange);
  };
}

const getServerTheme = (): LabTheme => "brass";
const getServerSound = (): boolean => false;

export function LabControls() {
  const theme = useSyncExternalStore(subscribeTheme, getStoredTheme, getServerTheme);
  const soundOn = useSyncExternalStore(subscribeSound, isSoundEnabled, getServerSound);

  useEffect(() => {
    if (theme === "brass") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", theme);
    }
  }, [theme]);

  return (
    <div className="flex flex-wrap items-center gap-3" aria-label="Laboratory controls">
      <div
        role="group"
        aria-label="Accent theme"
        className="flex items-center gap-1.5 border border-border px-2 py-1"
      >
        <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-muted">
          Lamp
        </span>
        {LAB_THEMES.map((item) => {
          const active = theme === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              aria-label={`Switch theme to ${item.label}`}
              title={`${item.label} accent`}
              onClick={() => applyLabTheme(item.id)}
              className={`flex h-6 w-6 items-center justify-center border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 focus-visible:ring-offset-background ${
                active ? "border-foreground" : "border-transparent hover:border-border"
              }`}
            >
              <span
                aria-hidden="true"
                className="block h-3.5 w-3.5"
                style={{ backgroundColor: item.swatch }}
              />
            </button>
          );
        })}
      </div>

      <button
        type="button"
        aria-pressed={soundOn}
        aria-label={soundOn ? "Sound on — mute lab sound effects" : "Sound off — enable lab sound effects"}
        onClick={() => setSoundEnabled(!soundOn)}
        className="inline-flex h-8 items-center gap-1.5 border border-border px-2.5 font-mono text-[11px] uppercase tracking-wider text-muted transition-colors hover:border-primary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 focus-visible:ring-offset-background"
      >
        {soundOn ? <Volume2 aria-hidden="true" size={14} className="text-primary" /> : <VolumeX aria-hidden="true" size={14} />}
        <span>{soundOn ? "Sound on" : "Sound off"}</span>
      </button>
    </div>
  );
}

export function DublinClock() {
  const [label, setLabel] = useState<string>("DUBLIN, IRELAND");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-IE", {
      timeZone: "Europe/Dublin",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZoneName: "short",
    });

    const update = () => {
      setLabel(`DUB ${formatter.format(new Date()).toUpperCase()}`);
    };

    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full bg-primary"
      />
      <span>{label}</span>
    </span>
  );
}