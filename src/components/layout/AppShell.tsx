"use client";

import React from "react";
import { Sheet } from "@/components/ui/sheet";
import TopAppBar from "./TopAppBar";
import LeftDrawer from "./LeftDrawer";
import BottomNav from "./BottomNav";
import Sidebar from "./Sidebar";
import RightPanel from "./RightPanel";

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <Sheet>
      {/* Root Layout wrapper - responsive flex row */}
      <div className="min-h-screen w-full flex bg-background text-foreground">
        
        {/* Permanent Sidebar on Desktop/Tablet (>= 768px) */}
        <div className="hidden md:block shrink-0">
          <Sidebar />
        </div>

        {/* Center column (App Bar + Content Feed + Bottom Nav) */}
        <div className="flex-1 flex flex-col min-w-0 min-h-screen relative pb-14 md:pb-0">
          {/* Header (TopAppBar) - menu toggle is mobile-only */}
          <TopAppBar />
          
          {/* Main Workspace: Feed + Right Panel side-by-side */}
          <div className="flex-1 flex items-start w-full min-h-0">
            {/* Feed area */}
            <main className="flex-1 min-w-0 flex flex-col min-h-full">
              {children}
            </main>
            
            {/* Right widget panel on Desktop (>= 1024px) */}
            <div className="hidden lg:block shrink-0">
              <RightPanel />
            </div>
          </div>

          {/* Sticky Bottom Navigation on Mobile (< 768px) */}
          <div className="block md:hidden">
            <BottomNav />
          </div>
        </div>

        {/* Collapsible Left Drawer Sheet (mobile-only menu triggered by TopAppBar) */}
        <LeftDrawer />
      </div>
    </Sheet>
  );
}
