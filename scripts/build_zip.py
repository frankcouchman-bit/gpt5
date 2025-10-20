import os, zipfile, pathlib
root = pathlib.Path(__file__).resolve().parents[1]
out = root / "seoscribe-starter.zip"
if out.exists():
    out.unlink()
with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
    for p in root.rglob("*"):
        if p.name == ".git" or "node_modules" in p.parts or p.name.endswith(".zip"):
            continue
        if p.is_file():
            z.write(p, p.relative_to(root))
print("Zipped to", out)
