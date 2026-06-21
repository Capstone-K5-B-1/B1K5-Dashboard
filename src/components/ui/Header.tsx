"use client";

import React from "react";
import { useSidebar } from "@/src/context/SidebarProvider";

export default function Header() {
  const { toggleCollapsed, toggleMobileOpen } = useSidebar();

  return (
    <header className="sticky top-0 z-20 h-16 flex items-center justify-between px-6 bg-white/80 backdrop-blur-md border-b border-border select-none">
      {/* Left side: Hamburger Toggle & Title */}
      <div className="flex items-center gap-4">
        {/* Mobile Toggle Button */}
        <button
          onClick={toggleMobileOpen}
          className="md:hidden p-2 rounded-[6px] hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Toggle Mobile Menu"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Breadcrumb Title */}
        <div className="flex flex-col items-start gap-1">
        <span className="text-base font-bold tracking-tight">Selamat Pagi, FILKOM</span>
        <span className="text-sm text-muted-foreground tracking-tight">Rabu, 03 Desmber 2026</span>
        </div>
      </div>

      {/* Right side: Actions & User Info */}
      <div className="flex items-center gap-4">
        {/* Notifications Icon */}
        <button
          className="relative p-2 rounded-[6px] hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Notifications"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          {/* Active indicator dot */}
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-primary rounded-full border-2 border-white" />
        </button>

        {/* User Card */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex flex-col text-right">
            <span className="text-sm font-semibold leading-none">Andreas</span>
            <span className="text-[11px] text-muted-foreground mt-1">Super Administrator</span>
          </div>
          {/* Avatar Profile */}
          <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm tracking-wider select-none border border-border shadow-xs">
            AN
          </div>
        </div>
      </div>
    </header>
  );
}
