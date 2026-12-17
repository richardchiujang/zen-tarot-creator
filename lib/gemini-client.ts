export type GeminiResult = {
  text: string | null;
  /** Base64-encoded image data of the first image part, if any. */
  image: string | null;
};

export async function callGemini(args: {
  model: string;
  prompt: string;
  image?: { data: string; mimeType: string };
}): Promise<GeminiResult> {
  const res = await fetch("/api/gemini", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(args),
  });

  const json = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(json?.error || `Request failed (${res.status})`);
  }
  return json as GeminiResult;
}
