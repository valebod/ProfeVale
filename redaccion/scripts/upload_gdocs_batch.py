#!/usr/bin/env python3
"""
redaccion/scripts/upload_gdocs_batch.py
Sube a Google Docs (usando únicamente el CLI `gdocs`) todos los borradores preparados
en redaccion/exports/borradores-gdocs/manifest.json que todavía no estén registrados
en doc-links.json. Idempotente: si ya fue subido, lo saltea.
"""

import json
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS_DIR = os.path.join(ROOT, "exports", "borradores-gdocs")
MANIFEST_PATH = os.path.join(DOCS_DIR, "manifest.json")
LINKS_PATH = os.path.join(DOCS_DIR, "doc-links.json")
META_PATH = os.path.join(DOCS_DIR, "doc-meta.json")


def load_json(path, default):
    if os.path.exists(path):
        with open(path, "r", encoding="utf-8") as f:
            return json.load(f)
    return default


def main():
    manifest = load_json(MANIFEST_PATH, [])
    links = load_json(LINKS_PATH, {})
    meta = load_json(META_PATH, {})

    uploaded = 0
    skipped = 0

    for item in manifest:
        art_id = item["id"]
        if art_id in links and links[art_id]:
            skipped += 1
            continue

        cmd = [
            "gdocs",
            "mutate",
            "import-md",
            item["mdPath"],
            "--title",
            item["title"],
            "--auto-fit-tables",
        ]
        res = subprocess.run(cmd, capture_output=True, text=True)
        out = (res.stdout or "") + "\n" + (res.stderr or "")
        if res.returncode != 0:
            print(f"[ERROR] {art_id}: {out.strip()}", file=sys.stderr)
            continue

        link_m = re.search(r"Link:\s*(https://docs\.google\.com/document/d/([a-zA-Z0-9_-]+)/edit)", out)
        if not link_m:
            print(f"[ERROR] {art_id}: no se encontró Link en salida:\n{out}", file=sys.stderr)
            continue

        url, doc_id = link_m.group(1), link_m.group(2)
        links[art_id] = url
        meta[art_id] = {"doc_id": doc_id, "url": url, "title": item["title"], "moved": False}
        uploaded += 1
        print(f"[OK] {art_id} -> {url}", flush=True)

        with open(LINKS_PATH, "w", encoding="utf-8") as f:
            json.dump(links, f, ensure_ascii=False, indent=2)
        with open(META_PATH, "w", encoding="utf-8") as f:
            json.dump(meta, f, ensure_ascii=False, indent=2)

    print(f"Resumen subida gdocs: {uploaded} nuevos, {skipped} ya existentes, total {len(links)}/{len(manifest)}")


if __name__ == "__main__":
    main()
