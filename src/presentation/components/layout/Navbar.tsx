"use client";

import Link from "next/link";

export function Navbar() {
  return (
    <nav className="border-b border-border bg-white sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          <Link href="/" className="text-sm font-medium tracking-tight">
            100X Tools
          </Link>
          <div className="flex items-center gap-5">
            <Link href="/" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Tools
            </Link>
            <Link href="/about" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              About
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
