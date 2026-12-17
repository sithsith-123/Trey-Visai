#!/usr/bin/env python3
"""Split src/raw-index.html into categorized files, exact block order preserved:
  public/legacy/*.css|*.js + manifest.json   every <style>/<script> block in order
  src/data/*.json                            pure data constants (incl. roadmap-km page)
"""
import re, json, os, subprocess, sys

src = open("src/raw-index.html", encoding="utf-8").read()
os.makedirs("public/legacy", exist_ok=True)
os.makedirs("src/data", exist_ok=True)
os.makedirs("scripts", exist_ok=True)

pat = re.compile(r"<(script|style)(\s[^>]*)?>", re.I)
close_of = {"script": re.compile(r"</script\s*>", re.I), "style": re.compile(r"</style\s*>", re.I)}

blocks, statics, pos, i = [], [], 0, 0
while True:
    m = pat.search(src, pos)
    if not m: break
    kind = m.group(1).lower()
    cm = close_of[kind].search(src, m.end())
    if not cm: break
    statics.append(src[pos:m.start()])
    attrs = m.group(2) or ""
    s_ = re.search(r'''src\s*=\s*["']([^"']+)["']''', attrs, re.I)
    i_ = re.search(r'''id\s*=\s*["']([^"']+)["']''', attrs, re.I)
    blocks.append({"i": i, "kind": kind, "src": s_.group(1) if s_ else None,
                   "id": i_.group(1) if i_ else None, "body": src[m.end():cm.start()]})
    pos = cm.end(); i += 1
statics.append(src[pos:])

def match_literal(t, j):
    ch = t[j]
    if ch in "[{":
        cl = "]" if ch == "[" else "}"
        depth, instr, esc = 0, None, False
        k = j
        while k < len(t):
            c = t[k]
            if instr:
                if esc: esc = False
                elif c == "\\": esc = True
                elif c == instr: instr = None
            else:
                if c in "\"'`": instr = c
                elif c == ch: depth += 1
                elif c == cl:
                    depth -= 1
                    if depth == 0: return k + 1
            k += 1
    elif ch in "\"'":
        k, esc = j + 1, False
        while k < len(t):
            c = t[k]
            if esc: esc = False
            elif c == "\\": esc = True
            elif c == ch: return k + 1
            k += 1
    return None

DATA_NAMES = {"CAREERS","QUIZ","UNIS","SCHS","JOBS","NGOS","IVQ","MAJ","LAD","BK",
              "IVSETS","PFD","KM","TVSEED","TVLOGO","TVGRAD","TVFX","TVAI","CVS",
              "NAV","HOME","SPN","G_ICON"}
SPECIAL = {"RMHTML"}          # -> src/data/roadmap-km.json (string), loaded pre-scripts

literals, hits = {}, []
decl = re.compile(r"(?:^|\n)(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*")
for b in blocks:
    if b["src"]: continue
    for mm in decl.finditer(b["body"]):
        name = mm.group(2)
        if name not in DATA_NAMES and name not in SPECIAL: continue
        j = mm.end()
        while j < len(b["body"]) and b["body"][j] in " \t": j += 1
        if j < len(b["body"]) and b["body"][j] in "[{\"'":
            end = match_literal(b["body"], j)
            if end:
                literals.setdefault(name, b["body"][j:end])
                if name in DATA_NAMES:
                    hits.append((b["i"], name, mm.start(1), end))

print("data:", ", ".join(f"{n}({len(v)})" for n, v in literals.items()))

js = "".join(f"const __{n} = {v};\n" for n, v in literals.items())
js += "console.log(JSON.stringify({" + ",".join(f"{n}:__{n}" for n in literals) + "}));"
open("scripts/_eval_tmp.js", "w", encoding="utf-8").write(js)
r = subprocess.run(["node", "scripts/_eval_tmp.js"], capture_output=True, text=True)
if os.path.exists("scripts/_eval_tmp.js"):
    os.remove("scripts/_eval_tmp.js")
if r.returncode != 0:
    print("EVAL FAIL:", r.stderr[:1500]); sys.exit(1)
data = json.loads(r.stdout)

for n in list(data):
    if n in SPECIAL: continue
    json.dump(data[n], open(f"src/data/{n.lower()}.json", "w", encoding="utf-8"), ensure_ascii=False)
json.dump(data["RMHTML"], open("src/data/roadmap-km.json", "w", encoding="utf-8"), ensure_ascii=False)
print("wrote", len(data), "json files")

# rewrite bodies: data consts -> __TV refs; RMHTML -> window.__RMHTML
by_block = {}
for bi, name, s0, e0 in hits:
    by_block.setdefault(bi, []).append((s0, e0, name))
for b in blocks:
    if b["src"]: continue
    body = b["body"]
    m = re.search(r'(?:^|\n)(const|let|var)\s+RMHTML\s*=\s*', body)
    rm_span = None
    if m:
        e = match_literal(body, m.end())
        if e: rm_span = (m.start(1), e)
    spans = list(by_block.get(b["i"], []))
    if rm_span: spans.append((rm_span[0], rm_span[1], "RMHTML"))
    for s0, e0, name in sorted(spans, reverse=True):
        ref = "window.__RMHTML" if name == "RMHTML" else f"__TV.{name}"
        body = body[:s0] + f"const {name} = {ref};" + body[e0:]
    b["body"] = body

manifest = []
for b in blocks:
    if b["src"]:
        manifest.append({"kind": b["kind"], "src": b["src"], "id": b["id"]}); continue
    ext = "css" if b["kind"] == "style" else "js"
    fname = re.sub(r"[^A-Za-z0-9._-]", "-", f'{b["i"]:03d}-{b["id"] or b["kind"]}') + f".{ext}"
    open(f"public/legacy/{fname}", "w", encoding="utf-8").write(b["body"])
    manifest.append({"kind": b["kind"], "file": fname, "id": b["id"], "len": len(b["body"])})
json.dump(manifest, open("public/legacy/manifest.json", "w"), indent=1)
json.dump({"names": [n for n in data if n not in SPECIAL]}, open("scripts/data-names.json", "w"))
print("blocks:", sum(1 for m_ in manifest if "file" in m_), "| DONE")
