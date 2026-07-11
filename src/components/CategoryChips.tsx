"use client";

import { useState } from "react";
import { categories } from "@/data/videos";

export default function CategoryChips() {
  const [active, setActive] = useState("All");

  return (
    <div className="sticky top-14 z-30 flex gap-3 overflow-x-auto bg-white px-3 py-3 [scrollbar-width:none] sm:px-4 [&::-webkit-scrollbar]:hidden">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setActive(cat)}
          className={`shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
            active === cat
              ? "bg-neutral-900 text-white"
              : "bg-neutral-100 text-neutral-900 hover:bg-neutral-200"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
