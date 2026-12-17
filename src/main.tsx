import { boot } from "./boot";

boot().catch(err => {
  console.error("Boot failed:", err);
  const el = document.getElementById("app");
  if (el) el.innerHTML = `<pre style="padding:24px;color:#c00">${String(err)}</pre>`;
});
