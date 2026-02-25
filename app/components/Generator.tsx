"use client";

import { useState } from "react";
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from "motion/react";
import { Wand2, Sparkles, AlertCircle, RefreshCw } from "lucide-react";
import TarotCard from "./TarotCard";

const STYLE_PROMPT = `Osho Zen Tarot style illustration, spiritual and meditative atmosphere, abstract oil painting with vibrant brushstrokes, mystical and surreal.
Composition: Centered symbolic element, fluid movement, dreamlike lighting, no text, no letters.
Resolution: 1024x1024, high definition, rich texture.
Subject: `;

export default function Generator() {
  const [prompt, setPrompt] = useState("乾 (天) Subject: A majestic, radiant golden sun-like sphere in a vast purple cosmic void, emitting powerful rays of creation and infinite energy.");
  const [editPrompt, setEditPrompt] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<"generate" | "edit">("generate");

  const generateImage = async () => {
    if (!prompt.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY });
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              text: STYLE_PROMPT + prompt,
            },
          ],
        },
      });

      let foundImage = false;
      if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            const base64EncodeString = part.inlineData.data;
            const imageUrl = `data:image/png;base64,${base64EncodeString}`;
            setImage(imageUrl);
            foundImage = true;
            break;
          }
        }
      }
      
      if (!foundImage) {
        throw new Error("No image generated. Please try a different prompt.");
      }
      
      // Switch to edit mode after successful generation if desired, or stay in generate
      // But user might want to edit immediately.
    } catch (err: any) {
      console.error("Generation error:", err);
      setError(err.message || "Failed to generate image");
    } finally {
      setLoading(false);
    }
  };

  const editImage = async () => {
    if (!editPrompt.trim() || !image) return;
    
    setLoading(true);
    setError(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY });
      
      // Extract base64 data from the current image URL
      const base64Data = image.split(",")[1];
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              inlineData: {
                data: base64Data,
                mimeType: "image/png",
              },
            },
            {
              text: editPrompt,
            },
          ],
        },
      });

      let foundImage = false;
      if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            const base64EncodeString = part.inlineData.data;
            const imageUrl = `data:image/png;base64,${base64EncodeString}`;
            setImage(imageUrl);
            foundImage = true;
            setEditPrompt(""); // Clear edit prompt on success
            break;
          }
        }
      }

      if (!foundImage) {
        throw new Error("No image generated from edit. Please try again.");
      }

    } catch (err: any) {
      console.error("Edit error:", err);
      setError(err.message || "Failed to edit image");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, action: () => void) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      action();
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 flex flex-col md:flex-row gap-8 items-start">
      {/* Left Column: Controls */}
      <div className="w-full md:w-1/2 space-y-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-serif text-amber-100 tracking-tight">
            Zen Tarot Creator
          </h1>
          <p className="text-amber-200/60 font-light text-sm">
            Manifest your inner vision into a mystical card.
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 space-y-6">
          {/* Mode Switcher */}
          {image && (
            <div className="flex p-1 bg-black/20 rounded-lg">
              <button
                onClick={() => setMode("generate")}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${
                  mode === "generate" 
                    ? "bg-amber-600 text-white shadow-sm" 
                    : "text-amber-200/60 hover:text-amber-100"
                }`}
              >
                Create New
              </button>
              <button
                onClick={() => setMode("edit")}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${
                  mode === "edit" 
                    ? "bg-purple-600 text-white shadow-sm" 
                    : "text-amber-200/60 hover:text-amber-100"
                }`}
              >
                Edit Current
              </button>
            </div>
          )}

          <AnimatePresence mode="wait">
            {mode === "generate" ? (
              <motion.div
                key="generate-input"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <label className="text-xs font-bold text-amber-500 uppercase tracking-widest">
                    Subject / Vision
                  </label>
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    onKeyDown={(e) => handleKeyDown(e, generateImage)}
                    placeholder="e.g. A majestic, radiant golden sun-like sphere in a vast purple cosmic void..."
                    className="w-full bg-black/40 border border-amber-500/20 rounded-xl p-4 text-amber-100 placeholder-amber-500/30 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all resize-none h-32"
                  />
                </div>
                <button
                  onClick={generateImage}
                  disabled={loading || !prompt.trim()}
                  className="w-full bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-600 hover:to-amber-500 text-white font-medium py-3 px-4 rounded-xl shadow-lg shadow-amber-900/20 flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                  {loading ? (
                    <RefreshCw className="w-5 h-5 animate-spin" />
                  ) : (
                    <Wand2 className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  )}
                  {loading ? "Divining..." : "Manifest Card"}
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="edit-input"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <label className="text-xs font-bold text-purple-400 uppercase tracking-widest">
                    Refine Vision
                  </label>
                  <textarea
                    value={editPrompt}
                    onChange={(e) => setEditPrompt(e.target.value)}
                    onKeyDown={(e) => handleKeyDown(e, editImage)}
                    placeholder="e.g. Add a retro filter, remove the background..."
                    className="w-full bg-black/40 border border-purple-500/20 rounded-xl p-4 text-purple-100 placeholder-purple-500/30 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 transition-all resize-none h-32"
                  />
                </div>
                <button
                  onClick={editImage}
                  disabled={loading || !editPrompt.trim()}
                  className="w-full bg-gradient-to-r from-purple-700 to-purple-600 hover:from-purple-600 hover:to-purple-500 text-white font-medium py-3 px-4 rounded-xl shadow-lg shadow-purple-900/20 flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                  {loading ? (
                    <RefreshCw className="w-5 h-5 animate-spin" />
                  ) : (
                    <Sparkles className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  )}
                  {loading ? "Transforming..." : "Transform Card"}
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="bg-red-900/20 border border-red-500/30 rounded-lg p-3 flex items-start gap-3 text-red-200 text-sm"
            >
              <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
              <p>{error}</p>
            </motion.div>
          )}
        </div>
      </div>

      {/* Right Column: Card Display */}
      <div className="w-full md:w-1/2 flex items-center justify-center min-h-[500px] bg-white/5 rounded-3xl border border-white/5 p-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-900/20 via-transparent to-transparent opacity-50" />
        <TarotCard imageSrc={image} isLoading={loading} prompt={prompt} />
      </div>
    </div>
  );
}
