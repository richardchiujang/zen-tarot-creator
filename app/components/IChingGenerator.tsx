"use client";

import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { ChevronLeft, ChevronRight, Download, Wand2, RefreshCw, AlertCircle } from 'lucide-react';
import Image from 'next/image';

// 64 Hexagram Data
const hexagrams = [
  { id: "01", name: "乾 (天)", subject: "A majestic, radiant golden sun-like sphere in a vast purple cosmic void, emitting powerful rays of creation and infinite energy." },
  { id: "02", name: "坤 (地)", subject: "Deep, nourishing dark soil with glowing golden veins, a vast fertile landscape extending to the horizon under a soft twilight." },
  { id: "03", name: "屯 (水雷)", subject: "A tiny, glowing green sprout pushing through hard, cracked earth during a thunderstorm with bolts of lightning in the background." },
  { id: "04", name: "蒙 (山下有泉)", subject: "A mysterious mountain peak shrouded in thick white mist, with a hidden, crystal clear spring flowing at its base." },
  { id: "05", name: "需 (水天上)", subject: "A calm person sitting in meditation under a dark, heavy rain cloud, waiting peacefully for the inevitable rain to fall." },
  { id: "06", name: "訟 (天水違行)", subject: "Two powerful currents of water and air clashing in mid-air, creating a swirling vortex of opposition and red energy." },
  { id: "07", name: "師 (地下有水)", subject: "A vast underground river flowing steadily beneath a quiet, dark field, representing hidden collective strength and discipline." },
  { id: "08", name: "比 (地上有水)", subject: "Many small streams harmoniously flowing together into a great, peaceful lake under a gentle blue sky." },
  { id: "09", name: "小畜 (風天)", subject: "Gentle wind moving colorful autumn leaves across a vast clear sky, representing small accumulation and subtle restraint." },
  { id: "10", name: "履 (天澤)", subject: "A graceful figure walking carefully on a path of lotus petals floating over a deep, still pond under a vast starlit sky." },
  { id: "11", name: "泰 (地天)", subject: "Heaven and Earth merging in a perfect horizon of gold and blue, flowers blooming in the sky and stars shining on the ground." },
  { id: "12", name: "否 (天地)", subject: "A wall of gray stone separating a bright sky and a dark earth, a sense of stagnation and cosmic silence." },
  { id: "13", name: "同人 (天火)", subject: "A circle of diverse silhouettes dancing around a central bonfire under a vast open sky, spirit of community and shared light." },
  { id: "14", name: "大有 (火天)", subject: "A golden harvest field glowing under a high noon sun, overflowing abundance and supreme clarity." },
  { id: "15", name: "謙 (地山)", subject: "A humble mountain hidden inside a deep valley, glowing with an inner light of modesty." },
  { id: "16", name: "豫 (雷地)", subject: "An explosion of vibrant colors and musical notes rising from the earth towards a thundering sky, joy and enthusiasm." },
  { id: "17", name: "隨 (澤雷)", subject: "A boat floating effortlessly down a winding river at sunset, following the natural flow of the water." },
  { id: "18", name: "蠱 (山風)", subject: "Ancient tree roots entangled with dark swirling mist, a butterfly emerging from a decaying cocoon, transformation through healing." },
  { id: "19", name: "臨 (地澤)", subject: "The first rays of spring sun hitting a frozen lake, ice beginning to melt into vibrant blue water, the approach of greatness." },
  { id: "20", name: "觀 (風地)", subject: "An eye made of swirling clouds looking down upon a vast landscape, contemplation and clear vision from above." },
  { id: "21", name: "噬嗑 (火雷)", subject: "A lightning bolt striking a hard crystal, shattering it to reveal a core of fire, justice and breaking through obstacles." },
  { id: "22", name: "賁 (山火)", subject: "A sunset painting a mountain range in brilliant pinks and golds, the beauty of form and aesthetic grace." },
  { id: "23", name: "剝 (山地)", subject: "Leaves falling from an ancient tree in a cold autumn wind, revealing the bare, essential structure of the branches." },
  { id: "24", name: "復 (地雷)", subject: "A single spark of light glowing deep inside a dark cavern, the return of energy and the turning point of winter." },
  { id: "25", name: "無妄 (天雷)", subject: "A child walking innocently under a sky where lightning dances without striking, pure action and unexpected providence." },
  { id: "26", name: "大畜 (山天)", subject: "A massive mountain holding a swirling galaxy within its peak, great accumulation of wisdom and power." },
  { id: "27", name: "頤 (山雷)", subject: "A blooming flower being fed by cosmic raindrops, the nourishment of body and spirit." },
  { id: "28", name: "大過 (澤風)", subject: "A thick wooden beam bowing under the weight of a brilliant, heavy star, a moment of extraordinary pressure." },
  { id: "29", name: "坎 (水)", subject: "Deep, swirling dark blue abyss with hidden phosphorescent lights, facing fear and navigating the depths." },
  { id: "30", name: "離 (火)", subject: "A double-layered flame dancing in a void, bright and clear, representing consciousness and clinging to light." },
  { id: "31", name: "咸 (澤山)", subject: "A mountain lake reflecting a silver moon so perfectly they seem to touch, mutual attraction and resonance." },
  { id: "32", name: "恆 (雷風)", subject: "A whirlpool that remains in the same spot amidst a flowing river, the dynamic balance of endurance." },
  { id: "33", name: "遯 (天山)", subject: "A mountain peak disappearing into the high clouds, a noble retreat into the unseen." },
  { id: "34", name: "大壯 (雷天)", subject: "A majestic white ram leaping across a sky filled with lightning, immense power controlled by righteousness." },
  { id: "35", name: "晉 (火地)", subject: "A golden sun rising directly out of the earth, illuminating everything with rapid progress." },
  { id: "36", name: "明夷 (地火)", subject: "A glowing ember buried deep under the sand at night, keeping the light alive in a time of darkness." },
  { id: "37", name: "家人 (風火)", subject: "A warm, glowing hearth inside a cabin while a gentle breeze blows outside, the harmony of the inner circle." },
  { id: "38", name: "睽 (火澤)", subject: "Two flames bending away from each other, yet illuminating the same space, finding unity in opposition." },
  { id: "39", name: "蹇 (水山)", subject: "A person standing before a high icy mountain with a freezing river at their back, a call to turn inward." },
  { id: "40", name: "解 (雷水)", subject: "Rain washing away a path through a dark forest, thunder clearing the air, liberation and release." },
  { id: "41", name: "損 (山澤)", subject: "Water evaporating from a mountain lake to form clouds, the beauty of simplicity and letting go." },
  { id: "42", name: "益 (風雷)", subject: "A storm pouring life-giving rain onto a dry valley, the wind carrying seeds of growth, true increase." },
  { id: "43", name: "夬 (澤天)", subject: "A dam bursting to release a flood of clear water into a sunny field, breakthrough and resolute decision." },
  { id: "44", name: "姤 (天風)", subject: "A single dark cloud appearing in a bright blue sky, the first meeting with a powerful hidden influence." },
  { id: "45", name: "萃 (澤地)", subject: "Many bright birds gathering at a sacred pond on a green plain, the energy of gathering together." },
  { id: "46", name: "升 (地風)", subject: "A delicate vine growing steadily upward towards a distant light in the sky, quiet and persistent ascension." },
  { id: "47", name: "困 (澤水)", subject: "A dried-up lake bed with a golden tree standing in the center, finding inner strength in a time of exhaustion." },
  { id: "48", name: "井 (水風)", subject: "An ancient stone well overflowing with glowing celestial water, the inexhaustible source of life." },
  { id: "49", name: "革 (澤火)", subject: "A snake shedding its skin in a bed of fire and water, total revolution and renewal." },
  { id: "50", name: "鼎 (火風)", subject: "A golden cauldron with three legs cooking a stew of stars, transformation and spiritual nourishment." },
  { id: "51", name: "震 (雷)", subject: "A sudden explosion of light and sound breaking a dark sky, shock that leads to awakening." },
  { id: "52", name: "艮 (山)", subject: "A majestic blue mountain standing absolutely still against a swirling sky, the power of stillness." },
  { id: "53", name: "漸 (風山)", subject: "A flock of wild geese flying in perfect formation over a high mountain, slow and steady progress." },
  { id: "54", name: "歸妹 (雷澤)", subject: "A young girl chasing a butterfly through a field of electric flowers, impulsive action and transient desire." },
  { id: "55", name: "豐 (雷火)", subject: "A city made of light under a thunderous golden sky, peak abundance and transient brilliance." },
  { id: "56", name: "旅 (火山)", subject: "A lone traveler with a lantern walking on a mountain ridge under a burning sunset sky." },
  { id: "57", name: "巽 (風)", subject: "A gentle but persistent wind blowing through a bamboo forest, the power of subtle penetration." },
  { id: "58", name: "兌 (澤)", subject: "Two smiling faces reflected in a bright, shimmering lake, the joy of communication." },
  { id: "59", name: "渙 (風水)", subject: "Wind scattering the mist over a wide ocean, the dissolving of hardness and expansion of the soul." },
  { id: "60", name: "節 (水澤)", subject: "Water flowing through a bamboo pipe into a small basin, the beauty of limitations." },
  { id: "61", name: "中孚 (風澤)", subject: "A dolphin leaping from a calm lake towards a soft breeze, inner truth and resonance." },
  { id: "62", name: "小過 (雷山)", subject: "A small bird flying low against a strong mountain wind, safety in modesty." },
  { id: "63", name: "既濟 (水火)", subject: "A perfect lotus blooming in a pool of water heated by a gentle flame, complete balance and fulfillment." },
  { id: "64", name: "未濟 (火水)", subject: "A fox poised to jump across a frozen river under a rising sun, eternal potential and not yet finished." }
];

const MasterStyle = "Art Style: Osho Zen Tarot style illustration, spiritual and meditative atmosphere, abstract oil painting with vibrant brushstrokes, mystical and surreal. Composition: Centered symbolic element, fluid movement, dreamlike lighting, no text, no letters. Resolution: 1024x1024. ";

export default function IChingGenerator() {
  const [index, setIndex] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const current = hexagrams[index];
  const fullPrompt = `${MasterStyle} Subject: ${current.subject}`;

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % hexagrams.length);
    setGeneratedImageUrl(null);
    setError(null);
  };

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + hexagrams.length) % hexagrams.length);
    setGeneratedImageUrl(null);
    setError(null);
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY });
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: fullPrompt }],
        },
      });

      let foundImage = false;
      if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            const base64EncodeString = part.inlineData.data;
            const imageUrl = `data:image/png;base64,${base64EncodeString}`;
            setGeneratedImageUrl(imageUrl);
            foundImage = true;
            break;
          }
        }
      }
      
      if (!foundImage) {
        throw new Error("No image generated. Please try again.");
      }
    } catch (err: any) {
      console.error("Generation error:", err);
      setError(err.message || "Failed to generate image");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (generatedImageUrl) {
      const link = document.createElement('a');
      link.href = generatedImageUrl;
      link.download = `IChing_${current.id}.png`;
      link.click();
    }
  };

  return (
    <div className="p-4 md:p-8 max-w-3xl mx-auto space-y-6 min-h-screen flex flex-col justify-center">
      {/* Header / Navigation */}
      <div className="flex justify-between items-center bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl shadow-xl text-white">
        <button 
          onClick={handlePrev}
          className="p-2 hover:bg-white/10 rounded-full transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-amber-100 tracking-wide">
            {current.id} - {current.name}
          </h2>
          <p className="text-sm text-amber-200/60 font-mono mt-1">
            {index + 1} / {hexagrams.length}
          </p>
        </div>
        
        <button 
          onClick={handleNext}
          className="p-2 hover:bg-white/10 rounded-full transition-colors"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Main Card */}
      <div className="bg-neutral-900/80 backdrop-blur-sm border-2 border-dashed border-neutral-700 rounded-3xl p-6 md:p-8 space-y-6 shadow-2xl">
        
        {/* Prompt Display */}
        <div className="bg-black/40 p-4 rounded-xl border border-white/5">
          <p className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-2">
            Prompt Configuration
          </p>
          <p className="text-sm font-mono text-neutral-400 leading-relaxed break-words">
            {fullPrompt}
          </p>
        </div>
        
        {/* Image Preview Area */}
        <div className="aspect-square w-full bg-black/60 rounded-2xl flex items-center justify-center overflow-hidden border border-white/10 relative group">
          {generatedImageUrl ? (
            <div className="relative w-full h-full">
               <Image 
                src={generatedImageUrl} 
                alt={current.name} 
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          ) : (
            <div className="text-center p-6">
              <span className="text-6xl mb-4 block opacity-20 grayscale">☯️</span>
              <p className="text-neutral-500 font-serif italic">
                The canvas is empty.<br/>Invoke the oracle to manifest the vision.
              </p>
            </div>
          )}
          
          {isGenerating && (
             <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-10">
                <RefreshCw className="w-12 h-12 text-amber-500 animate-spin" />
             </div>
          )}
        </div>

        {/* Error Message */}
        {error && (
            <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-3 flex items-start gap-3 text-red-200 text-sm">
              <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
              <p>{error}</p>
            </div>
        )}

        {/* Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button 
            className="w-full bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-medium py-3 px-4 rounded-xl shadow-lg shadow-indigo-900/20 flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={handleGenerate}
            disabled={isGenerating}
          >
            <Wand2 className="w-5 h-5" /> 
            {isGenerating ? "Manifesting..." : "Generate Vision"}
          </button>
          
          <button 
            className="w-full bg-neutral-800 hover:bg-neutral-700 text-white font-medium py-3 px-4 rounded-xl border border-white/10 flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!generatedImageUrl || isGenerating}
            onClick={handleDownload}
          >
            <Download className="w-5 h-5" /> 
            Save as {current.id}.png
          </button>
        </div>
      </div>
    </div>
  );
}
