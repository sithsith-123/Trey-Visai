# ElevenLabs AI voice setup (English questions)

1. Get an API key: elevenlabs.io > Profile > API Keys > Create. Copy it. Do NOT put it in any website file.
2. Supabase > Edge Functions > Secrets > Add secret
   Name: ELEVENLABS_API_KEY   Value: (your ElevenLabs key) > Save
3. Supabase > Edge Functions > Deploy a new function > Via Editor
   Function name: tts
   Delete the sample code, paste ALL of supabase/functions/tts/index.ts, click Deploy.
4. Open the tts function > Details/Settings > turn OFF "Verify JWT" (Enforce JWT verification) > Save.
5. Open the site with start-site.bat, switch to English, start an interview.
   Pick a voice in the "AI:" dropdown. Choose "Standard voice" to turn AI off.

If it fails, the site falls back to the normal voice and shows a message.
Check Supabase > Edge Functions > tts > Logs for the reason (for example 401 = wrong ElevenLabs key).
