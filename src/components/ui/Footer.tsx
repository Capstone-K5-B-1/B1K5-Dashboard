import React from "react";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-white border-t border-border py-4 px-6 text-xs sm:text-sm text-muted-foreground flex flex-col sm:flex-row items-center justify-between gap-2 select-none shrink-0">
      <span>
        &copy; {currentYear} Capstone Kelompok 5 B.1. All rights reserved.
      </span>
      <div className="flex items-center gap-4">
        <Link href="#" className="hover:text-foreground hover:underline transition-colors">
          Privacy Policy
        </Link>
        <Link href="#" className="hover:text-foreground hover:underline transition-colors">
          Terms of Service
        </Link>
      </div>
    </footer>
  );
}
