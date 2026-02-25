"use client";

import { motion } from "motion/react";
import Image from "next/image";

interface TarotCardProps {
  imageSrc: string | null;
  isLoading: boolean;
  prompt?: string;
}

export default function TarotCard({ imageSrc, isLoading, prompt }: TarotCardProps) {
  return (
    <div className="relative w-full max-w-md aspect-[3/4] mx-auto perspective-[1000px]">
      <motion.div
        className="w-full h-full relative rounded-2xl overflow-hidden shadow-2xl border-4 border-amber-500/30 bg-neutral-900"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        {isLoading ? (
          <div className="absolute inset-0 flex items-center justify-center bg-neutral-900">
            <motion.div
              className="w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <p className="absolute mt-24 text-amber-500/80 font-serif tracking-widest text-sm animate-pulse">
              DIVINING...
            </p>
          </div>
        ) : imageSrc ? (
          <div className="relative w-full h-full group">
            <Image
              src={imageSrc}
              alt={prompt || "Tarot Card"}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          </div>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-neutral-500 p-8 text-center border-2 border-dashed border-neutral-800 m-4 rounded-xl">
            <span className="text-4xl mb-4 opacity-20">🎴</span>
            <p className="font-serif italic text-lg">The void awaits your vision.</p>
          </div>
        )}
        
        {/* Card Frame Overlay */}
        <div className="absolute inset-0 border-[1px] border-amber-500/20 rounded-2xl pointer-events-none m-2" />
        <div className="absolute inset-0 border-[1px] border-amber-500/10 rounded-2xl pointer-events-none m-1" />
      </motion.div>
    </div>
  );
}
