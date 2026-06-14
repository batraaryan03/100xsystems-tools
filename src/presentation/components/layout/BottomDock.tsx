"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { tools } from "@/application/constants/tools";

export function BottomDock() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const filtered = tools.filter(
    (t) => !search || t.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {/* Overlay */}
      {open && (
        <div className="fixed inset-0 bg-black/20 z-40" onClick={() => setOpen(false)} />
      )}

      {/* Panel */}
      {open && (
        <div
          ref={panelRef}
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 w-[90vw] max-w-md glass-strong rounded-2xl shadow-2xl p-4 max-h-[60vh] flex flex-col"
        >
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tools..."
            className="w-full bg-transparent border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-foreground/30 mb-3"
            autoFocus
          />
          <div className="overflow-y-auto flex-1 space-y-0.5">
            {filtered.map((tool) => (
              <Link
                key={tool.slug}
                href={tool.href}
                onClick={() => { setOpen(false); setSearch(""); }}
                className="block px-3 py-2.5 rounded-xl text-sm hover:bg-foreground/5 transition-colors"
              >
                <span className="font-medium">{tool.name}</span>
                <span className="text-muted-foreground ml-2 text-xs">{tool.category}</span>
              </Link>
            ))}
            {filtered.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-4">No tools found</p>
            )}
          </div>
        </div>
      )}

      {/* Dock Button */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <button
          onClick={() => setOpen(!open)}
          className="glass-strong rounded-full px-6 py-3 shadow-lg hover:shadow-xl transition-all duration-200 text-sm font-medium flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          Tools
        </button>
      </div>
    </>
  );
}
