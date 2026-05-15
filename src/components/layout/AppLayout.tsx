import React from "react";
import { Topbar } from "./Topbar";

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="flex flex-col h-screen w-full bg-[var(--color-bg-secondary)] overflow-hidden font-sans text-[var(--color-text-primary)]">
      <Topbar activeView="Transactions" showLogo={true} />
      <div className="flex flex-1 min-h-0">
        <main className="flex flex-col flex-1 min-w-0 overflow-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}
