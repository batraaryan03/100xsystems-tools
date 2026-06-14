"use client";

import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { ToolCard } from "@/presentation/components/composite/ToolCard";
import { tools, categories } from "@/application/constants/tools";

export default function Home() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredTools = useMemo(() => {
    return tools.filter((tool) => {
      const matchesCategory =
        activeCategory === "all" || tool.category === activeCategory;
      const matchesSearch =
        !search ||
        tool.name.toLowerCase().includes(search.toLowerCase()) ||
        tool.description.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="text-2xl font-medium tracking-tight">
          Free browser tools for everyday files.
        </h1>
        <p className="text-sm text-muted-foreground mt-2">
          Private by design. No uploads.
        </p>
      </div>

      <div className="max-w-sm mb-6">
        <Input
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-white border-border h-9 text-sm"
        />
      </div>

      <div className="flex gap-1 mb-8 text-xs">
        {categories.map((cat) => (
          <button
            key={cat.slug}
            onClick={() => setActiveCategory(cat.slug)}
            className={`px-3 py-1 transition-colors ${
              activeCategory === cat.slug
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTools.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>

      {filteredTools.length === 0 && (
        <p className="text-sm text-muted-foreground py-12 text-center">
          No tools found.
        </p>
      )}
    </div>
  );
}
