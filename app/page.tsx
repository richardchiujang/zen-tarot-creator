"use client";

import { useState } from "react";
import Divination from "./components/Divination";
import IChingGenerator from "./components/IChingGenerator";
import { Sparkles, Image as ImageIcon } from "lucide-react";

export default function Home() {
  const [mode, setMode] = useState<"divination" | "generator">("divination");

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center p-4 overflow-hidden">
      {/* Cosmic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-950 via-neutral-950 to-black" />
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay" />
        <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-[radial-gradient(circle_at_50%_50%,_rgba(120,50,255,0.1),transparent_50%)] animate-pulse duration-[10s]" />
      </div>

      {/* Navigation Switcher */}
      <div className="relative z-20 mb-8 flex bg-white/10 backdrop-blur-md rounded-full p-1 border border-white/20">
        <button
          onClick={() => setMode("divination")}
          className={`flex items-center gap-2 px-6 py-2 rounded-full text-sm font-medium transition-all ${
            mode === "divination"
              ? "bg-amber-600 text-white shadow-lg"
              : "text-amber-100/70 hover:text-white hover:bg-white/5"
          }`}
        >
          <Sparkles className="w-4 h-4" />
          易經占卜 (Divination)
        </button>
        <button
          onClick={() => setMode("generator")}
          className={`flex items-center gap-2 px-6 py-2 rounded-full text-sm font-medium transition-all ${
            mode === "generator"
              ? "bg-indigo-600 text-white shadow-lg"
              : "text-indigo-100/70 hover:text-white hover:bg-white/5"
          }`}
        >
          <ImageIcon className="w-4 h-4" />
          卦象生圖 (Generator)
        </button>
      </div>

      <div className="relative z-10 w-full">
        {mode === "divination" ? <Divination /> : <IChingGenerator />}
      </div>
      
      <footer className="relative z-10 mt-12 text-center text-neutral-500 text-xs font-serif tracking-widest opacity-60">
        <p>POWERED BY GEMINI 2.5 FLASH</p>
      </footer>
    </main>
  );
}
