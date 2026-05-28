"use client";

import React from "react";
import { SidebarProvider } from "./SidebarProvider";
import AppSidebar from "../components/ui/AppSidebar";
import Header from "../components/ui/Header";
import Footer from "../components/ui/Footer";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <LayoutContent>{children}</LayoutContent>
    </SidebarProvider>
  );
}

function LayoutContent({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex bg-[#FAFCFE] text-foreground font-sans">
      {/* Sidebar Navigation */}
      <AppSidebar />

      {/* Main Panel Container */}
      <div className="flex-grow flex flex-col min-h-screen overflow-hidden">
        {/* Sticky Header */}
        <Header />

        {/* Dynamic Content Area */}
        <main className="flex-grow p-6 md:p-8 bg-[#FAFCFE] overflow-y-auto">
          <div className="max-w-7xl mx-auto space-y-6">
            {children}
          </div>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}
