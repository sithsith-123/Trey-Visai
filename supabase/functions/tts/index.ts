// Supabase Edge Function: tts
// Turns English interview questions into speech with ElevenLabs.
// The ElevenLabs key stays here as a secret (ELEVENLABS_API_KEY) and never goes to the browser.
const VOICES: Record<string, string> = {
  rachel: "21m00Tcm4TlvDq8ikWT0", // female, calm
  adam: "pNInz6obpgDQGcFmaJgB",   // male, deep
  antoni: "ErXwobaYiN019PkySvjV", // male, friendly
  bella: "EXAVITQu4vr4xnSDxMaL",  // female, soft
};
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  try {
    const key = Deno.env.get("ELEVENLABS_API_KEY");
    if (!key) return new Response("Missing ELEVENLABS_API_KEY secret", { status: 500, headers: CORS });
    const { text, voice } = await req.json();
    const t = String(text || "").trim();
    // Limits protect your credits from misuse
    if (!t || t.length > 300) return new Response("Text must be 1-300 characters", { status: 400, headers: CORS });
    const id = VOICES[String(voice)] || VOICES.rachel;
    const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${id}?output_format=mp3_44100_64`, {
      method: "POST",
      headers: { "xi-api-key": key, "Content-Type": "application/json", Accept: "audio/mpeg" },
      body: JSON.stringify({ text: t, model_id: "eleven_multilingual_v2", voice_settings: { stability: 0.5, similarity_boost: 0.75 } }),
    });
    if (!r.ok) return new Response("ElevenLabs error " + r.status + ": " + (await r.text()), { status: 502, headers: CORS });
    return new Response(r.body, { headers: { ...CORS, "Content-Type": "audio/mpeg", "Cache-Control": "public, max-age=604800" } });
  } catch (e) {
    return new Response("Error: " + (e as Error).message, { status: 500, headers: CORS });
  }
});
