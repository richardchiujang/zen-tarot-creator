import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

// Only the models the app actually uses may be requested by the client.
const ALLOWED_MODELS = new Set(["gemma-3-27b-it", "gemini-2.5-flash-image"]);
const ALLOWED_MIME_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);
const MAX_PROMPT_LENGTH = 4000;
const MAX_IMAGE_BASE64_LENGTH = 10 * 1024 * 1024;

type GeminiRequest = {
  model?: unknown;
  prompt?: unknown;
  image?: { data?: unknown; mimeType?: unknown } | null;
};

function badRequest(message: string) {
  return NextResponse.json({ error: message }, { status: 400 });
}

export async function POST(req: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("GEMINI_API_KEY is not set on the server.");
    return NextResponse.json({ error: "Server is not configured." }, { status: 500 });
  }

  let body: GeminiRequest;
  try {
    body = await req.json();
  } catch {
    return badRequest("Invalid JSON body.");
  }

  const { model, prompt, image } = body;

  if (typeof model !== "string" || !ALLOWED_MODELS.has(model)) {
    return badRequest("Unsupported model.");
  }
  if (typeof prompt !== "string" || !prompt.trim() || prompt.length > MAX_PROMPT_LENGTH) {
    return badRequest("Invalid prompt.");
  }

  const parts: Array<
    { text: string } | { inlineData: { data: string; mimeType: string } }
  > = [];

  if (image) {
    const { data, mimeType } = image;
    if (
      typeof data !== "string" ||
      data.length === 0 ||
      data.length > MAX_IMAGE_BASE64_LENGTH ||
      typeof mimeType !== "string" ||
      !ALLOWED_MIME_TYPES.has(mimeType)
    ) {
      return badRequest("Invalid image.");
    }
    parts.push({ inlineData: { data, mimeType } });
  }
  parts.push({ text: prompt });

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model,
      contents: { parts },
    });

    let imageData: string | null = null;
    for (const part of response.candidates?.[0]?.content?.parts ?? []) {
      if (part.inlineData?.data) {
        imageData = part.inlineData.data;
        break;
      }
    }

    return NextResponse.json({
      text: response.text ?? null,
      image: imageData,
    });
  } catch (err) {
    console.error("Gemini request failed:", err);
    return NextResponse.json({ error: "Gemini request failed." }, { status: 502 });
  }
}
