"use client";

import Link from "next/link";
import { Dock, DockIcon } from "@/components/ui/dock";

export function Navbar() {
  return (
    <nav className="glass-strong sticky top-0 z-50 border-b border-border/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <Link href="/" className="text-base font-semibold tracking-tight">
            100X Tools
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Tools
            </Link>
            <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              About
            </Link>
          </div>

          {/* Mobile dock */}
          <div className="md:hidden">
            <Dock direction="middle" iconSize={32} iconMagnification={48} iconDistance={100}>
              <DockIcon>
                <Link href="/" className="flex items-center justify-center w-full h-full text-xs font-medium">
                  Home
                </Link>
              </DockIcon>
              <DockIcon>
                <Link href="/#tools" className="flex items-center justify-center w-full h-full text-xs font-medium">
                  Tools
                </Link>
              </DockIcon>
              <DockIcon>
                <Link href="/about" className="flex items-center justify-center w-full h-full text-xs font-medium">
                  About
                </Link>
              </DockIcon>
            </Dock>
          </div>
        </div>
      </div>
    </nav>
  );
}
