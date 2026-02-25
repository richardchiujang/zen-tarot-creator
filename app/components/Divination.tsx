"use client";

import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Sparkles, Scroll, RefreshCw, AlertCircle, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from "motion/react";
import Image from 'next/image';
import { hexagrams, Hexagram } from '../data/hexagrams';

export default function Divination() {
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState<Hexagram | null>(null);
  const [interpretation, setInterpretation] = useState<string | null>(null);
  const [isDivining, setIsDivining] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDivination = async () => {
    if (!question.trim()) return;

    setIsDivining(true);
    setError(null);
    setResult(null);
    setInterpretation(null);

    try {
      // 1. Randomly select a hexagram
      const randomIndex = Math.floor(Math.random() * hexagrams.length);
      const selectedHexagram = hexagrams[randomIndex];
      setResult(selectedHexagram);

      // 2. Call Gemini for interpretation
      const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY });
      
      const prompt = `
        User Question: "${question}"
        
        Divination Result:
        Hexagram: ${selectedHexagram.id} - ${selectedHexagram.name} (${selectedHexagram.symbol})
        Structure: ${selectedHexagram.structure}
        Judgment: ${selectedHexagram.judgment}
        Nature: ${selectedHexagram.nature}
        Image Imagery: ${selectedHexagram.subject}
        
        Please act as a wise I Ching master. Interpret this hexagram in the context of the user's question.
        Provide a thoughtful, mystical, yet practical guidance. 
        Explain the symbolism of the hexagram and how it relates to the user's situation.
        Also, please reference the "Image Imagery" provided above to explain the visual metaphor of the hexagram.
        
        IMPORTANT: Please provide the entire response in Traditional Chinese (繁體中文).
        請務必使用「現代日常語法」來進行解說，讓內容淺顯易懂，貼近生活。
      `;

      const response = await ai.models.generateContent({
        model: 'gemma-3-27b-it',  // gemini-3-flash-preview
        contents: {
          parts: [{ text: prompt }],
        },
      });

      const text = response.text;
      if (text) {
        setInterpretation(text);
      } else {
        throw new Error("Failed to generate interpretation.");
      }

    } catch (err: any) {
      console.error("Divination error:", err);
      setError(err.message || "The spirits are silent. Please try again.");
    } finally {
      setIsDivining(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleDivination();
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 md:p-8 flex flex-col items-center justify-center min-h-[80vh] space-y-8">
      
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-amber-100 tracking-wider drop-shadow-lg">
          易經占卜
        </h1>
        <p className="text-amber-200/60 font-mono text-sm tracking-widest uppercase">
          I Ching Oracle
        </p>
      </div>

      {/* Input Section */}
      <div className="w-full max-w-2xl bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-2xl transition-all hover:border-amber-500/30">
        <div className="space-y-4">
          <label className="block text-xs font-bold text-amber-500 uppercase tracking-widest">
            請輸入您的問題
          </label>
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="誠心默念您的問題，然後在此輸入..."
            className="w-full bg-black/40 border border-amber-500/20 rounded-xl p-4 text-amber-100 placeholder-amber-500/30 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all resize-none h-24 text-lg font-serif"
            disabled={isDivining}
          />
          <button
            onClick={handleDivination}
            disabled={isDivining || !question.trim()}
            className="w-full bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-600 hover:to-amber-500 text-white font-medium py-4 px-6 rounded-xl shadow-lg shadow-amber-900/20 flex items-center justify-center gap-3 transition-all disabled:opacity-50 disabled:cursor-not-allowed group text-lg tracking-wide"
          >
            {isDivining ? (
              <RefreshCw className="w-6 h-6 animate-spin" />
            ) : (
              <Sparkles className="w-6 h-6 group-hover:scale-110 transition-transform" />
            )}
            {isDivining ? "請示卦象中..." : "開始占卜"}
          </button>
        </div>
      </div>

      {/* Error Message */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="w-full max-w-2xl bg-red-900/20 border border-red-500/30 rounded-lg p-4 flex items-center gap-3 text-red-200"
          >
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
            <p>{error}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Result Section */}
      <AnimatePresence mode="wait">
        {result && !isDivining && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {/* Left: Hexagram Card & Image */}
            <div className="space-y-6">
              <div className="bg-neutral-900/80 border border-amber-500/20 rounded-2xl p-8 text-center shadow-2xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-900/10 via-transparent to-transparent opacity-50" />
                
                <div className="relative z-10 space-y-4">
                  <div className="text-8xl text-amber-500 font-serif leading-none select-none">
                    {result.symbol}
                  </div>
                  <h2 className="text-3xl font-bold text-amber-100 font-serif">
                    {result.id}. {result.name}
                  </h2>
                  <p className="text-amber-200/60 font-mono text-sm uppercase tracking-widest">
                    {result.structure}
                  </p>
                </div>
              </div>

              {/* Image Display */}
              <div className="aspect-square w-full bg-black/40 rounded-2xl border border-white/10 flex flex-col items-center justify-center p-0 text-center relative overflow-hidden">
                 <Image 
                   src={`/hexagrams/IChing_${result.id.toString().padStart(2, '0')}.png`} 
                   alt={result.name} 
                   fill 
                   className="object-cover transition-transform duration-700 hover:scale-105"
                   unoptimized
                   onError={(e) => {
                     // Fallback if image not found
                     const target = e.target as HTMLImageElement;
                     target.style.display = 'none';
                     target.parentElement?.querySelector('.fallback-icon')?.classList.remove('hidden');
                   }}
                 />
                 
                 {/* Fallback Icon (hidden by default, shown on error) */}
                 <div className="fallback-icon hidden absolute inset-0 bg-neutral-900 flex flex-col items-center justify-center">
                    <div className="text-[12rem] leading-none text-amber-500/80 filter drop-shadow-[0_0_20px_rgba(245,158,11,0.3)] select-none">
                      {result.symbol}
                    </div>
                    <p className="text-neutral-500 font-serif italic text-xs mt-8 px-4 opacity-60">
                      Upload public/hexagrams/IChing_{result.id.toString().padStart(2, '0')}.png
                    </p>
                 </div>
              </div>
            </div>

            {/* Right: Interpretation */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6 h-fit">
              <div className="space-y-4 border-b border-white/10 pb-6">
                <div className="flex items-start gap-3">
                  <Scroll className="w-5 h-5 text-amber-500 shrink-0 mt-1" />
                  <div>
                    <h3 className="text-sm font-bold text-amber-500 uppercase tracking-widest mb-1">
                      Judgment
                    </h3>
                    <p className="text-amber-100/90 font-serif text-lg leading-relaxed">
                      {result.judgment}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-5 shrink-0" /> {/* Spacer */}
                  <div>
                    <h3 className="text-sm font-bold text-amber-500 uppercase tracking-widest mb-1">
                      Nature
                    </h3>
                    <p className="text-amber-100/80 font-serif italic">
                      {result.nature}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-bold text-purple-400 uppercase tracking-widest flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Oracle&apos;s Guidance
                </h3>
                {interpretation ? (
                  <div className="prose prose-invert prose-amber max-w-none">
                    <div className="text-neutral-200 leading-relaxed whitespace-pre-wrap font-sans">
                      {interpretation}
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center py-12">
                     <RefreshCw className="w-8 h-8 text-amber-500/50 animate-spin" />
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
