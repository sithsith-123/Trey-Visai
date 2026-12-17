// src/boot.ts — boots the legacy SPA engine inside the Vite/React shell.
// Load all JSON data, set window globals, load the legacy manifest in order.

import { createClient } from "@supabase/supabase-js";

// --- Static body segments: #ov, #pn, #toast are already in index.html ---

// --- Env → window globals (replaces config.js block 009) ---
function injectEnv() {
  (window as any).SUPABASE_URL =
    import.meta.env.VITE_SUPABASE_URL ||
    "https://mbcnsobpnelcnxdxyuwl.supabase.co";
  (window as any).SUPABASE_ANON_KEY =
    import.meta.env.VITE_SUPABASE_ANON_KEY ||
    "sb_publishable_9ljwM_1UwbGPzGFUYbr3yQ_Ngi64n3E";
  // window.supabase replaces the CDN block 008
  (window as any).supabase = {
    createClient: (url: string, key: string) => createClient(url, key),
  };
}

// --- Data constants → window.__TV (keys UPPERCASE as in legacy) ---
import tvgrad from "./data/tvgrad.json";
import tvlogo from "./data/tvlogo.json";
import careers from "./data/careers.json";
import quiz from "./data/quiz.json";
import unis from "./data/unis.json";
import schs from "./data/schs.json";
import jobs from "./data/jobs.json";
import ngos from "./data/ngos.json";
import ivq from "./data/ivq.json";
import nav from "./data/nav.json";
import home from "./data/home.json";
import spn from "./data/spn.json";
import maj from "./data/maj.json";
import cvs from "./data/cvs.json";
import ivsets from "./data/ivsets.json";
import tvfx from "./data/tvfx.json";
import tvai from "./data/tvai.json";
import lad from "./data/lad.json";
import bk from "./data/bk.json";
import g_icon from "./data/g_icon.json";
import km from "./data/km.json";
import pfd from "./data/pfd.json";
import tvseed from "./data/tvseed.json";
import roadmap_km from "./data/roadmap-km.json";

const TV: Record<string, unknown> = {
  TVGRAD: tvgrad, TVLOGO: tvlogo, CAREERS: careers, QUIZ: quiz,
  UNIS: unis, SCHS: schs, JOBS: jobs, NGOS: ngos, IVQ: ivq,
  NAV: nav, HOME: home, SPN: spn, MAJ: maj, CVS: cvs, IVSETS: ivsets,
  TVFX: tvfx, TVAI: tvai, LAD: lad, BK: bk, G_ICON: g_icon,
  KM: km, PFD: pfd, TVSEED: tvseed, RMHTML: roadmap_km,
};

function injectData() {
  (window as any).__TV = TV;
  (window as any).__RMHTML = TV.RMHTML as string;
}

// --- Load legacy manifest in exact document order ---
// Skip external entries: 008 (supabase CDN) and 009 (config.js)
const SKIP = new Set([
  "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2",
  "config.js",
]);

async function loadManifest() {
  const r = await fetch("/legacy/manifest.json");
  const manifest = (await r.json()) as Array<{
    kind: string;
    file?: string;
    src?: string;
    id?: string | null;
  }>;

  for (const entry of manifest) {
    if (entry.src) {
      if (SKIP.has(entry.src)) continue;
      const s = document.createElement("script");
      s.src = entry.src;
      s.async = false;
      document.head.appendChild(s);
      await new Promise(res => {
        s.onload = () => res(null);
        s.onerror = () => { console.warn("ext fail", entry.src); res(null); };
      });
    } else if (entry.file) {
      if (entry.kind === "style") {
        if (entry.id) {
          const css = await fetch(`/legacy/${entry.file}`).then(res => res.text());
          const st = document.createElement("style");
          st.id = entry.id;
          st.textContent = css;
          document.head.appendChild(st);
        } else {
          const l = document.createElement("link");
          l.rel = "stylesheet";
          l.href = `/legacy/${entry.file}`;
          document.head.appendChild(l);
          await new Promise<void>(res => {
            l.onload = () => res();
            l.onerror = () => { console.warn("style fail", entry.file); res(); };
          });
        }
      } else {
        const s = document.createElement("script");
        s.src = `/legacy/${entry.file}`;
        s.async = false;
        document.body.appendChild(s);
        await new Promise<void>(res => {
          s.onload = () => res();
          s.onerror = () => { console.error("script fail", entry.file); res(); };
        });
      }
    }
  }
}

export async function boot() {
  injectEnv();
  injectData();
  await loadManifest();
}
