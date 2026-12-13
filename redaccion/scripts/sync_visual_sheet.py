#!/usr/bin/env python3
"""
redaccion/scripts/sync_visual_sheet.py
Sincroniza en el archivo .xlsx de Control Editorial (exportado desde Google Sheets):
- Asegura la columna Q: "Escena visual / Prompt de portada" para control anti-repetición.
- Completa Escena (image_alt) y Prompt (nano_banana_prompt) de todos los artículos locales (.md).
- Sincroniza Estado="Publicado" y "URL publicada" para artículos ya publicados.
- Agrega al calendario los artículos publicados o programados que todavía no figuren.
- Preserva intactas las 3 pestañas, notas de Vale, fechas/horas manuales y desplegables.

Uso:
  python3 sync_visual_sheet.py <input.xlsx> <output.xlsx>
"""

import glob
import json
import os
import re
import sys
import zipfile

SCRIPTS_DIR = os.path.dirname(os.path.abspath(__file__))
REDACCION_ROOT = os.path.dirname(SCRIPTS_DIR)
if SCRIPTS_DIR not in sys.path:
    sys.path.insert(0, SCRIPTS_DIR)

from read_control_sheet import parse_xlsx, normalize_excel_date, normalize_excel_time  # noqa: E402
from generate_control_sheet import build_sheet_xml, STYLES_XML, TRANSMEDIA_DOC_URL  # noqa: E402

VISUAL_COL_NAME = "Escena visual / Prompt de portada"


def parse_md_frontmatter(path: str) -> dict:
    raw = open(path, encoding="utf8").read()
    m = re.match(r"^---\r?\n(.*?)\r?\n---", raw, re.S)
    fm = {}
    if m:
        for line in m.group(1).splitlines():
            kv = re.match(r"^([a-zA-Z0-9_]+):\s*(.*)$", line)
            if kv:
                k, v = kv.group(1), kv.group(2).strip()
                if len(v) >= 2 and ((v[0] == '"' and v[-1] == '"') or (v[0] == "'" and v[-1] == "'")):
                    v = v[1:-1].replace('\\"', '"')
                fm[k] = v
    return fm


def norm_title(s: str) -> str:
    return re.sub(r"[^a-z0-9]+", " ", (s or "").lower()).strip()


def match_source_name(url: str, sources_cfg: list) -> str:
    u = (url or "").lower()
    for s in sources_cfg:
        if any(d.lower() in u for d in s.get("domains", [])):
            return s.get("name", "")
    return ""


def main():
    if len(sys.argv) < 3:
        print("Uso: sync_visual_sheet.py <input.xlsx> <output.xlsx>", file=sys.stderr)
        sys.exit(1)

    src_xlsx = sys.argv[1]
    out_xlsx = sys.argv[2]

    config = json.load(open(os.path.join(REDACCION_ROOT, "config", "newsroom.config.json"), encoding="utf8"))
    cat_labels = {c["id"]: c["label"] for c in config["editorialRules"]["categories"]}
    sources_cfg = config["whitelistedSources"]

    articles = []
    by_slug = {}
    by_doi = {}
    for p in sorted(glob.glob(os.path.join(REDACCION_ROOT, "content", "articulos", "*.md"))):
        fm = parse_md_frontmatter(p)
        slug = fm.get("slug", "").strip()
        if not slug:
            continue
        fm["_file"] = os.path.basename(p)
        fm["_url"] = f"https://profevale.com.ar/articulos/{slug}/"
        alt = fm.get("image_alt", "").strip()
        prompt = fm.get("nano_banana_prompt", "").strip()
        fm["_visual"] = f"Escena: {alt}\nPrompt: {prompt}" if prompt else f"Escena: {alt}"
        articles.append(fm)
        by_slug[slug] = fm
        doi = fm.get("source_doi", "").strip().lower()
        if doi:
            by_doi[doi] = fm

    sheets = parse_xlsx(src_xlsx)
    cal_rows = sheets.get("Calendario Editorial", [])
    sug_rows = sheets.get("Sugerencias de Vale", [])
    reg_rows = sheets.get("Fuentes y Reglas", [])

    if not cal_rows:
        raise RuntimeError("No se encontró la pestaña 'Calendario Editorial'.")

    headers = cal_rows[0]
    if VISUAL_COL_NAME not in headers:
        headers.append(VISUAL_COL_NAME)

    id_col = headers.index("ID")
    estado_col = headers.index("Estado")
    fecha_col = headers.index("Fecha")
    hora_col = headers.index("Hora (AR/UY)")
    titulo_col = headers.index("Título editorial propuesto")
    doi_col = headers.index("DOI / Identificador")
    url_col = headers.index("URL publicada")
    vis_col = headers.index(VISUAL_COL_NAME)

    matched_slugs = set()
    max_id_num = 0
    updated_existing = 0

    for r in cal_rows[1:]:
        while len(r) < len(headers):
            r.append("")
        r[fecha_col] = normalize_excel_date(r[fecha_col])
        r[hora_col] = normalize_excel_time(r[hora_col])

        m_id = re.search(r"(\d+)", r[id_col])
        if m_id:
            max_id_num = max(max_id_num, int(m_id.group(1)))

        art = None
        m_slug = re.search(r"/articulos/([^/]+)/?", r[url_col])
        if m_slug and m_slug.group(1) in by_slug:
            art = by_slug[m_slug.group(1)]
        if not art and r[doi_col].strip().lower() in by_doi:
            art = by_doi[r[doi_col].strip().lower()]
        if not art:
            t_words = set(norm_title(r[titulo_col]).split())
            best = (0, None)
            for a in articles:
                a_words = set(norm_title(a.get("title", "")).split())
                inter = len(t_words & a_words)
                if inter > best[0]:
                    best = (inter, a)
            if best[0] >= 4:
                art = best[1]

        if art:
            matched_slugs.add(art["slug"])
            if str(art.get("status", "published")).lower() in ("published", "publicado"):
                r[estado_col] = "Publicado"
                r[url_col] = art["_url"]
            r[vis_col] = art["_visual"]
            updated_existing += 1
        else:
            print(f"Aviso: fila sin artículo local asociado: {r[id_col]} | {r[titulo_col]}")

    missing_arts = [a for a in articles if a["slug"] not in matched_slugs]
    missing_arts.sort(key=lambda a: (a.get("date", ""), a["slug"]))

    added_new = 0
    for a in missing_arts:
        max_id_num += 1
        new_id = f"ART-{max_id_num:03d}"
        is_pub = str(a.get("status", "published")).lower() in ("published", "publicado")
        row = [
            new_id,
            "Publicado" if is_pub else "Autorizado",
            "Atemporal",
            "2 - Normal",
            a.get("date", ""),
            "12:00",
            a.get("title", ""),
            cat_labels.get(a.get("category", ""), a.get("category", "")),
            a.get("summary", ""),
            match_source_name(a.get("source_url", ""), sources_cfg),
            a.get("source_title", ""),
            a.get("source_doi", ""),
            a.get("source_url", ""),
            TRANSMEDIA_DOC_URL,
            "",
            a["_url"] if is_pub else "",
            a["_visual"],
        ]
        cal_rows.append(row)
        added_new += 1
        print(f"Agregado {new_id}: [{a.get('date', '')}] {a['slug']}")

    reg_headers = reg_rows[0] if reg_rows else ["Bloque", "Detalle operativo"]
    for r in reg_rows[1:]:
        while len(r) < len(reg_headers):
            r.append("")
    if not any("diversidad visual" in (r[0] or "").lower() for r in reg_rows[1:]):
        reg_rows.append([
            "Control de diversidad visual (portadas)",
            "Antes de generar una imagen nueva, revisar la columna 'Escena visual / Prompt de portada' en 'Calendario Editorial' para evitar repetir escenarios, encuadres u objetos (como escritorios de madera, libros, cuadernos o tazas). Registrar siempre la escena y el prompt de cada portada creada o modificada."
        ])

    if sug_rows:
        for r in sug_rows[1:]:
            while len(r) < len(sug_rows[0]):
                r.append("")

    cal_widths = [10, 14, 13, 18, 13, 13, 44, 24, 46, 26, 40, 26, 38, 52, 32, 42, 68]
    while len(cal_widths) < len(headers):
        cal_widths.append(40)
    cal_validations = [
        ("B2:B200", "Autorizado,Revisar,Pausar,Publicado,Actualizar,Archivar"),
        ("C2:C200", "Inmediata,Atemporal"),
        ("D2:D200", "1 - Alta (Titular),2 - Normal,3 - Reserva"),
    ]
    sug_widths = [15, 42, 34, 14, 18, 20, 18, 42, 22, 38]
    sug_validations = [
        ("D2:D200", "Inmediata,Atemporal"),
        ("E2:E200", "1 - Alta (Titular),2 - Normal,3 - Reserva"),
        ("I2:I200", "Pendiente,En investigación,Convertido a borrador,Sin fuente verificada"),
    ]
    reg_widths = [32, 95]

    sheet1_xml = build_sheet_xml(cal_rows, cal_widths, cal_validations)
    sheet2_xml = build_sheet_xml(sug_rows, sug_widths, sug_validations)
    sheet3_xml = build_sheet_xml(reg_rows, reg_widths)

    content_types = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/worksheets/sheet3.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>"""
    root_rels = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>"""
    workbook_xml = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="Calendario Editorial" sheetId="1" r:id="rId1"/>
    <sheet name="Sugerencias de Vale" sheetId="2" r:id="rId2"/>
    <sheet name="Fuentes y Reglas" sheetId="3" r:id="rId3"/>
  </sheets>
</workbook>"""
    wb_rels = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet3.xml"/>
  <Relationship Id="rId4" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>"""

    os.makedirs(os.path.dirname(os.path.abspath(out_xlsx)), exist_ok=True)
    with zipfile.ZipFile(out_xlsx, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("[Content_Types].xml", content_types)
        z.writestr("_rels/.rels", root_rels)
        z.writestr("xl/workbook.xml", workbook_xml)
        z.writestr("xl/_rels/workbook.xml.rels", wb_rels)
        z.writestr("xl/styles.xml", STYLES_XML)
        z.writestr("xl/worksheets/sheet1.xml", sheet1_xml)
        z.writestr("xl/worksheets/sheet2.xml", sheet2_xml)
        z.writestr("xl/worksheets/sheet3.xml", sheet3_xml)

    print(
        f"OK: {out_xlsx} ({len(cal_rows) - 1} filas, {len(headers)} columnas; "
        f"actualizadas={updated_existing}, agregadas={added_new}, col Q='{headers[-1]}')"
    )


if __name__ == "__main__":
    main()
