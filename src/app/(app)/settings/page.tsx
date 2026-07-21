"use client";

import React, { useState, useEffect } from "react";
import { useMock } from "@/lib/mockStore";
import { ShieldCheck, Moon, Sun, Compass, Check } from "lucide-react";

type Theme = "light" | "dark" | "midnight" | "ocean";

export default function SettingsPage() {
  const { currentUser } = useMock();
  const [theme, setTheme] = useState<Theme>("light");

  // Load theme on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedTheme = (localStorage.getItem("agora_theme") as Theme) || "light";
      setTheme(savedTheme);
    }
  }, []);

  const handleThemeChange = (newTheme: Theme) => {
    setTheme(newTheme);
    if (typeof window !== "undefined") {
      localStorage.setItem("agora_theme", newTheme);

      // Reset classes on documentElement
      const classes = ["dark", "theme-midnight", "theme-ocean"];
      document.documentElement.classList.remove(...classes);

      if (newTheme === "dark") {
        document.documentElement.classList.add("dark");
      } else if (newTheme === "midnight") {
        document.documentElement.classList.add("theme-midnight");
      } else if (newTheme === "ocean") {
        document.documentElement.classList.add("theme-ocean");
      }
    }
  };

  return (
    <div className="flex flex-col p-4 gap-6 font-sans">
      <div className="flex flex-col">
        <h1 className="text-xl font-bold tracking-tight">Settings</h1>
      </div>

      {/* Theme Picker Section */}
      <div className="border border-border/80 rounded-lg p-4 space-y-3.5 bg-card">
        <div className="space-y-0.5">
          <h2 className="text-xs font-bold text-foreground">Interface Theme</h2>
          <p className="text-[11px] text-muted-foreground">
            Select your preferred visual style for the Agora campus client.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 mt-2">
          {/* Light Theme */}
          <button
            onClick={() => handleThemeChange("light")}
            className={`p-3 rounded-lg border text-left flex items-center justify-between transition-colors cursor-pointer ${
              theme === "light"
                ? "border-primary bg-primary/5 text-foreground font-bold"
                : "border-border/60 hover:bg-muted text-muted-foreground"
            }`}
          >
            <div className="flex items-center gap-2">
              <Sun className="h-4 w-4 shrink-0" />
              <span className="text-xs">Light Mode</span>
            </div>
            {theme === "light" && <Check className="h-4 w-4 text-primary shrink-0" />}
          </button>

          {/* Dark Theme */}
          <button
            onClick={() => handleThemeChange("dark")}
            className={`p-3 rounded-lg border text-left flex items-center justify-between transition-colors cursor-pointer ${
              theme === "dark"
                ? "border-primary bg-primary/5 text-foreground font-bold"
                : "border-border/60 hover:bg-muted text-muted-foreground"
            }`}
          >
            <div className="flex items-center gap-2">
              <Moon className="h-4 w-4 shrink-0" />
              <span className="text-xs">Dark Mode</span>
            </div>
            {theme === "dark" && <Check className="h-4 w-4 text-primary shrink-0" />}
          </button>

          {/* Midnight Theme */}
          <button
            onClick={() => handleThemeChange("midnight")}
            className={`p-3 rounded-lg border text-left flex items-center justify-between transition-colors cursor-pointer ${
              theme === "midnight"
                ? "border-primary bg-primary/5 text-foreground font-bold"
                : "border-border/60 hover:bg-muted text-muted-foreground"
            }`}
          >
            <div className="flex items-center gap-2">
              <Compass className="h-4 w-4 shrink-0 text-blue-500" />
              <span className="text-xs">Midnight</span>
            </div>
            {theme === "midnight" && <Check className="h-4 w-4 text-primary shrink-0" />}
          </button>

          {/* Ocean Theme */}
          <button
            onClick={() => handleThemeChange("ocean")}
            className={`p-3 rounded-lg border text-left flex items-center justify-between transition-colors cursor-pointer ${
              theme === "ocean"
                ? "border-primary bg-primary/5 text-foreground font-bold"
                : "border-border/60 hover:bg-muted text-muted-foreground"
            }`}
          >
            <div className="flex items-center gap-2">
              <Compass className="h-4 w-4 shrink-0 text-teal-500" />
              <span className="text-xs">Ocean</span>
            </div>
            {theme === "ocean" && <Check className="h-4 w-4 text-primary shrink-0" />}
          </button>
        </div>
      </div>

      {/* Account Info Card */}
      <div className="border border-border/80 rounded-lg p-4 space-y-2 bg-card">
        <h2 className="text-xs font-bold text-foreground">Academic Profile Status</h2>
        <div className="text-xs text-muted-foreground space-y-1.5 pt-1">
          <div className="flex items-center justify-between">
            <span>Email</span>
            <span className="font-mono text-[11px] text-foreground">{currentUser.email}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Verified Domain</span>
            <span className="text-[10px] text-green-600 font-bold flex items-center gap-0.5">
              <ShieldCheck className="h-3.5 w-3.5 fill-green-500/10" />
              Active College Student
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
