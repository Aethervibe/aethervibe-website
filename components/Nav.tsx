"use client";
import { useState } from "react";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="/" className="text-xl font-bold text-[#0F1F3D]">
          Aether<span className="text-emerald-500">vibe</span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <a href="/insights" className="hover:text-emerald-600 transition-colors">Insights</a>
          <a href="/open-questions" className="hover:text-emerald-600 transition-colors">Open Questions</a>
          <a href="/about" className="hover:text-emerald-600 transition-colors">About</a>
          <a href="/faq" className="hover:text-emerald-600 transition-colors">FAQ</a>
          <a
            href="mailto:ceo@aethervibe.com"
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Contact
          </a>
        </div>

        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
          <div className="w-5 h-0.5 bg-gray-700 mb-1" />
          <div className="w-5 h-0.5 bg-gray-700 mb-1" />
          <div className="w-5 h-0.5 bg-gray-700" />
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4 text-sm font-medium text-gray-600">
          <a href="/insights" onClick={() => setOpen(false)}>Insights</a>
          <a href="/open-questions" onClick={() => setOpen(false)}>Open Questions</a>
          <a href="/about" onClick={() => setOpen(false)}>About</a>
          <a href="/faq" onClick={() => setOpen(false)}>FAQ</a>
          <a href="mailto:ceo@aethervibe.com" onClick={() => setOpen(false)} className="bg-emerald-500 text-white px-4 py-2 rounded-lg text-center">
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}
