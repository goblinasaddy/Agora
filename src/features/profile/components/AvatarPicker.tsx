"use client";

import React, { useRef } from "react";
import { ILLUSTRATED_AVATARS } from "../utils/avatars";
import { Upload, Check, ImageIcon } from "lucide-react";

interface AvatarPickerProps {
  currentAvatarUrl: string | null;
  onSelectAvatar: (url: string) => void;
}

export default function AvatarPicker({ currentAvatarUrl, onSelectAvatar }: AvatarPickerProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Convert file to Base64 data url to persist in mockStore/localStorage
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") {
        onSelectAvatar(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex flex-col gap-4 font-sans">
      <div className="flex flex-col sm:flex-row items-center gap-4 p-3 bg-muted/40 rounded-lg border border-border/60">
        <div className="relative h-16 w-16 rounded-full border-2 border-primary overflow-hidden bg-background shrink-0 shadow-sm">
          {currentAvatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={currentAvatarUrl} alt="Selected Avatar" className="h-full w-full object-cover" />
          ) : (
            <div className="h-full w-full flex items-center justify-center bg-muted text-muted-foreground">
              <ImageIcon className="h-6 w-6" />
            </div>
          )}
        </div>
        <div className="flex flex-col items-center sm:items-start text-center sm:text-left gap-1">
          <h4 className="text-sm font-bold text-foreground">Profile Avatar</h4>
          <p className="text-[11px] text-muted-foreground">
            Select an illustrated avatar from the grid or upload your own profile image.
          </p>
        </div>
      </div>

      <div className="border border-border/80 rounded-lg p-3 bg-background shadow-xs">
        <h5 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">
          Option 1: Choose Illustration
        </h5>

        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5 max-h-60 overflow-y-auto p-1 scrollbar-none">
          {ILLUSTRATED_AVATARS.map((avatar) => {
            const isSelected = currentAvatarUrl === avatar.url;
            return (
              <button
                key={avatar.seed}
                type="button"
                onClick={() => onSelectAvatar(avatar.url)}
                className={`relative flex items-center justify-center p-1 rounded-lg border bg-card transition-all active:scale-95 cursor-pointer aspect-square hover:bg-muted/40 ${
                  isSelected
                    ? "border-primary ring-2 ring-primary/20 scale-102"
                    : "border-border hover:border-muted-foreground/30"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={avatar.url} alt={avatar.seed} className="h-full w-full object-contain" />
                {isSelected && (
                  <div className="absolute -top-1 -right-1 h-3.5 w-3.5 bg-primary rounded-full flex items-center justify-center shadow-xs border border-background">
                    <Check className="h-2 w-2 text-primary-foreground stroke-[3px]" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="border border-border/80 border-dashed rounded-lg p-4 bg-background/50 hover:bg-background/80 transition-colors flex flex-col items-center justify-center text-center gap-2">
        <h5 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
          Option 2: Upload Custom Photo
        </h5>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileUpload}
          accept="image/*"
          className="hidden"
        />
        <button
          type="button"
          onClick={triggerFileSelect}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-secondary text-secondary-foreground rounded-md border border-border hover:bg-muted transition-colors cursor-pointer active:scale-95"
        >
          <Upload className="h-3.5 w-3.5" />
          Choose Image File
        </button>
        <span className="text-[10px] text-muted-foreground">Supports PNG, JPG, or WEBP (Max 1MB)</span>
      </div>
    </div>
  );
}
