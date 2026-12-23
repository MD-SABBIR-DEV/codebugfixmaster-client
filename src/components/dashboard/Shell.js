"use client";
import { useState } from "react";

export default function Shell({ tabs }) {
  const [active, setActive] = useState(Object.keys(tabs)[0]);
  return (
    <main className="mx-auto max-w-5xl p-4">
      <div className="mb-6 flex gap-2 overflow-x-auto">
        {Object.keys(tabs).map((name) => (
          <button
            key={name}
            onClick={() => setActive(name)}
            className={`rounded-lg px-4 py-2 ${active === name ? "bg-primary text-white" : "bg-card"}`}
          >
            {name}
          </button>
        ))}
      </div>
      {tabs[active]}
    </main>
  );
}
