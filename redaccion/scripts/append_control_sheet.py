#!/usr/bin/env python3
"""
redaccion/scripts/append_control_sheet.py
Agrega nuevas filas (propuestas verificadas) a la planilla de Control Editorial (.xlsx)
o fusiona filas faltantes desde un .xlsx local preservando ediciones manuales de Vale
en el .xlsx recién exportado desde Google Drive.

Modos de uso:
  python3 append_control_sheet.py <input.xlsx> <items.json> <output.xlsx>
  python3 append_control_sheet.py <input.xlsx> --merge-xlsx <local.xlsx> <output.xlsx> [--promote-review-to-authorized]
  python3 append_control_sheet.py <input.xlsx> --refresh-rules-only <output.xlsx>

Garantías:
- Preserva las 3 pestañas ('Calendario Editorial', 'Sugerencias de Vale', 'Fuentes y Reglas'),
  estilos, columna Q ('Escena visual / Prompt de portada') y desplegables nativos.
- Evita duplicados por ID, enlace fuente, DOI/identificador y título normalizado.
- Asigna Estado='Autorizado' por defecto (según editorialRules.defaultNewArticleStatus).
- Actualiza 'Fuentes y Reglas' con la lista blanca vigente y la regla de cupo 2–4/día.
"""

import argparse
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
DEFAULT_HEADERS = [
    "ID",
    "Estado",
    "Tipo",
    "Prioridad",
    "Fecha",
    "Hora (AR/UY)",
    "Título editorial propuesto",
    "Categoría",
    "Ángulo pedagógico y metáfora cotidiana",
    "Fuente verificada (Lista Blanca)",
    "Título original de la fuente",
    "DOI / Identificador",
    "Enlace fuente original",
    "Borrador editable (Google Doc)",
    "Notas de Vale (ediciones / cambios)",
    "URL publicada",
    VISUAL_COL_NAME,
]


def norm_text(s: str) -> str:
    return re.sub(r"[^a-z0-9]+", " ", (s or "").lower()).strip()


def norm_url(s: str) -> str:
    u = (s or "").strip().lower()
    if not u:
        return ""
    u = re.sub(r"^https?://(www\.)?", "", u)
    return u.rstrip("/")


def parse_id_num(art_id: str) -> int:
    m = re.search(r"(\d+)", str(art_id or ""))
    return int(m.group(1)) if m else 0


def build_rules_rows(config: dict) -> list:
    win = config.get("googleWorkspace", {}).get("publishWindow", {})
    normal_cap = win.get("normalPerDay", 2)
    max_cap = win.get("maxPerDay", 4)
    backlog = win.get("backlogThreshold", 50)
    urgent_trigger = win.get("urgentOverflowTrigger", 2)
    sources = config.get("whitelistedSources", [])
    default_status = config.get("editorialRules", {}).get("defaultNewArticleStatus", "Autorizado")

    rows = [
        ["Bloque", "Detalle operativo"],
        [
            "Curaduría diaria matutina",
            f"07:00 (AR/UY): busca novedades en las {len(sources)} fuentes verificadas (organismos internacionales, universidades, revistas científicas, Vaticano, América Latina y Argentina) y procesa primero 'Sugerencias de Vale'. Carga propuestas nuevas en 'Calendario Editorial' con Estado = '{default_status}'.",
        ],
        [
            "Ritmo y cupo dinámico diario",
            f"Ventana 08:00–20:00 (AR/UY). Ritmo habitual: {normal_cap} artículos por día (priorizando 'Inmediata' urgentes sobre 'Atemporal'). Puede escalar hasta {max_cap} por día cuando haya {urgent_trigger} o más notas urgentes ('Inmediata') o más de {backlog} artículos acumulados en 'Autorizado'.",
        ],
        [
            "Control de Vale (Estado)",
            "Todo tema nuevo entra como 'Autorizado'. Si querés frenar o ajustar alguno, cambiá Estado a 'Revisar' o 'Pausar', o dejá indicaciones en 'Notas de Vale'.",
        ],
        [
            "Modificar antes o después de publicar",
            "Editá el borrador en el Google Doc vinculado o en 'Notas de Vale' y poné Estado = 'Actualizar' (si ya salió) o 'Autorizado' (si estaba en Revisar).",
        ],
        [
            "Archivar un artículo publicado",
            "Cambiá Estado a 'Archivar'. El motor mueve el archivo a redaccion/archivo/, lo retira de /articulos/, RSS y sitemap.xml, y crea una redirección 301 limpia sin errores 404.",
        ],
        [
            "Control de diversidad visual (portadas)",
            "Antes de generar una imagen nueva, revisar la columna 'Escena visual / Prompt de portada' en 'Calendario Editorial' para evitar repetir escenarios, encuadres u objetos. Registrar siempre la escena y el prompt de cada portada creada o modificada. Solo fotografía realista (editorial-35mm).",
        ],
    ]
    for i, src in enumerate(sources, start=1):
        domains_str = ", ".join(src.get("domains", []))
        rows.append([
            f"Fuente {i} ({src.get('type', 'verificada')})",
            f"{src.get('name', '')} — {domains_str}",
        ])
    return rows


def collect_existing_keys(rows: list, headers: list) -> dict:
    idx = {h: i for i, h in enumerate(headers)}
    keys = {"ids": set(), "urls": set(), "dois": set(), "titles": set()}
    for r in rows:
        art_id = (r[idx["ID"]] if "ID" in idx and idx["ID"] < len(r) else "").strip().upper()
        url = norm_url(r[idx["Enlace fuente original"]] if "Enlace fuente original" in idx and idx["Enlace fuente original"] < len(r) else "")
        doi = (r[idx["DOI / Identificador"]] if "DOI / Identificador" in idx and idx["DOI / Identificador"] < len(r) else "").strip().lower()
        title = norm_text(r[idx["Título editorial propuesto"]] if "Título editorial propuesto" in idx and idx["Título editorial propuesto"] < len(r) else "")
        if art_id:
            keys["ids"].add(art_id)
        if url:
            keys["urls"].add(url)
        if doi:
            keys["dois"].add(doi)
        if title:
            keys["titles"].add(title)
    return keys


def is_duplicate(keys: dict, art_id: str, url: str, doi: str, title: str) -> bool:
    if art_id and art_id.strip().upper() in keys["ids"]:
        return True
    nu = norm_url(url)
    if nu and nu in keys["urls"]:
        return True
    nd = (doi or "").strip().lower()
    if nd and nd in keys["dois"]:
        return True
    nt = norm_text(title)
    if nt and nt in keys["titles"]:
        return True
    return False


def register_key(keys: dict, art_id: str, url: str, doi: str, title: str) -> None:
    if art_id:
        keys["ids"].add(art_id.strip().upper())
    nu = norm_url(url)
    if nu:
        keys["urls"].add(nu)
    nd = (doi or "").strip().lower()
    if nd:
        keys["dois"].add(nd)
    nt = norm_text(title)
    if nt:
        keys["titles"].add(nt)


def normalize_item_row(item: dict, headers: list, next_id: int, default_status: str) -> list:
    art_id = (item.get("id") or item.get("ID") or f"ART-{next_id:03d}").strip()
    estado = (item.get("estado") or item.get("Estado") or default_status).strip()
    tipo = (item.get("tipo") or item.get("Tipo") or "Atemporal").strip()
    prioridad = (
        item.get("prioridad")
        or item.get("Prioridad")
        or ("1 - Alta (Titular)" if tipo.lower() == "inmediata" else "2 - Normal")
    ).strip()
    fecha = normalize_excel_date(item.get("fecha") or item.get("Fecha") or "")
    hora = normalize_excel_time(item.get("hora") or item.get("Hora (AR/UY)") or "09:00")
    titulo = (item.get("titulo") or item.get("Título editorial propuesto") or "").strip()
    categoria = (item.get("categoria") or item.get("Categoría") or "Humanismo y Sociedad").strip()
    angulo = (item.get("angulo") or item.get("Ángulo pedagógico y metáfora cotidiana") or "").strip()
    fuente = (item.get("fuente") or item.get("Fuente verificada (Lista Blanca)") or "").strip()
    titulo_fuente = (item.get("titulo_fuente") or item.get("Título original de la fuente") or "").strip()
    doi = (item.get("doi") or item.get("DOI / Identificador") or "").strip()
    url = (item.get("url") or item.get("Enlace fuente original") or "").strip()
    doc = (item.get("doc") or item.get("Borrador editable (Google Doc)") or "Pendiente de redacción automática").strip()
    notas = (item.get("notas") or item.get("Notas de Vale (ediciones / cambios)") or "").strip()
    url_pub = (item.get("url_publicada") or item.get("URL publicada") or "").strip()
    escena = (item.get("escena_visual") or item.get(VISUAL_COL_NAME) or "").strip()

    mapping = {
        "ID": art_id,
        "Estado": estado,
        "Tipo": tipo,
        "Prioridad": prioridad,
        "Fecha": fecha,
        "Hora (AR/UY)": hora,
        "Título editorial propuesto": titulo,
        "Categoría": categoria,
        "Ángulo pedagógico y metáfora cotidiana": angulo,
        "Fuente verificada (Lista Blanca)": fuente,
        "Título original de la fuente": titulo_fuente,
        "DOI / Identificador": doi,
        "Enlace fuente original": url,
        "Borrador editable (Google Doc)": doc,
        "Notas de Vale (ediciones / cambios)": notas,
        "URL publicada": url_pub,
        VISUAL_COL_NAME: escena,
    }
    return [mapping.get(h, "") for h in headers]


def write_xlsx(out_xlsx: str, cal_rows: list, sug_rows: list, reg_rows: list, headers: list) -> None:
    cal_widths = [10, 14, 13, 18, 13, 13, 44, 24, 46, 26, 40, 26, 38, 52, 32, 42, 68]
    while len(cal_widths) < len(headers):
        cal_widths.append(40)
    cal_validations = [
        ("B2:B400", "Autorizado,Revisar,Pausar,Publicado,Actualizar,Archivar"),
        ("C2:C400", "Inmediata,Atemporal"),
        ("D2:D400", "1 - Alta (Titular),2 - Normal,3 - Reserva"),
    ]
    sug_widths = [15, 42, 34, 14, 18, 20, 18, 42, 22, 38]
    sug_validations = [
        ("D2:D400", "Inmediata,Atemporal"),
        ("E2:E400", "1 - Alta (Titular),2 - Normal,3 - Reserva"),
        ("I2:I400", "Pendiente,En investigación,Convertido a borrador,Sin fuente verificada"),
    ]
    reg_widths = [36, 100]

    sheet1_xml = build_sheet_xml(cal_rows, cal_widths, cal_validations)
    sheet2_xml = build_sheet_xml(sug_rows, sug_widths, sug_validations)
    sheet3_xml = build_sheet_xml(reg_rows, reg_widths)

    content_types = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.relationships+xml"/>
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


def main():
    parser = argparse.ArgumentParser(description="Agrega filas nuevas o fusiona un .xlsx en Control Editorial.")
    parser.add_argument("input_xlsx", help="Planilla base recién exportada de Google Drive.")
    parser.add_argument("items_or_out", nargs="?", help="Archivo JSON con filas nuevas (modo estándar).")
    parser.add_argument("output_xlsx", nargs="?", help="Ruta de salida .xlsx.")
    parser.add_argument("--merge-xlsx", help="Fusiona filas faltantes desde un .xlsx local.")
    parser.add_argument("--refresh-rules-only", action="store_true", help="Solo actualiza la pestaña 'Fuentes y Reglas'.")
    parser.add_argument("--promote-review-to-authorized", action="store_true", help="Pasa a 'Autorizado' las filas fusionadas que venían en 'Revisar' sin notas de Vale.")
    args = parser.parse_args()

    if args.merge_xlsx or args.refresh_rules_only:
        out_xlsx = args.output_xlsx or args.items_or_out
        items_json = None
    else:
        items_json = args.items_or_out
        out_xlsx = args.output_xlsx

    if not out_xlsx:
        parser.error("Falta indicar <output.xlsx>.")

    config_path = os.path.join(REDACCION_ROOT, "config", "newsroom.config.json")
    with open(config_path, "r", encoding="utf-8") as f:
        config = json.load(f)
    default_status = config.get("editorialRules", {}).get("defaultNewArticleStatus", "Autorizado")

    sheets = parse_xlsx(args.input_xlsx)
    cal_rows = sheets.get("Calendario Editorial", [])
    sug_rows = sheets.get("Sugerencias de Vale", [])

    if not cal_rows:
        cal_rows = [list(DEFAULT_HEADERS)]
    headers = list(cal_rows[0])
    if VISUAL_COL_NAME not in headers:
        headers.append(VISUAL_COL_NAME)
        cal_rows[0] = headers

    fecha_col = headers.index("Fecha") if "Fecha" in headers else -1
    hora_col = headers.index("Hora (AR/UY)") if "Hora (AR/UY)" in headers else -1
    id_col = headers.index("ID") if "ID" in headers else 0
    max_id = 0

    for r in cal_rows[1:]:
        while len(r) < len(headers):
            r.append("")
        if fecha_col >= 0:
            r[fecha_col] = normalize_excel_date(r[fecha_col])
        if hora_col >= 0:
            r[hora_col] = normalize_excel_time(r[hora_col])
        max_id = max(max_id, parse_id_num(r[id_col]))

    keys = collect_existing_keys(cal_rows[1:], headers)
    added = 0
    skipped = 0

    if items_json:
        with open(items_json, "r", encoding="utf-8") as f:
            payload = json.load(f)
        items = payload.get("items", payload) if isinstance(payload, dict) else payload
        if not isinstance(items, list):
            raise ValueError("El archivo JSON debe contener una lista de objetos o {'items': [...]}.")
        for item in items:
            art_id = (item.get("id") or item.get("ID") or "").strip()
            url = (item.get("url") or item.get("Enlace fuente original") or "").strip()
            doi = (item.get("doi") or item.get("DOI / Identificador") or "").strip()
            title = (item.get("titulo") or item.get("Título editorial propuesto") or "").strip()
            if not title and not url:
                skipped += 1
                continue
            if is_duplicate(keys, art_id, url, doi, title):
                skipped += 1
                print(f"Omitido (duplicado): {art_id or title[:60]}")
                continue
            max_id += 1
            row = normalize_item_row(item, headers, max_id, default_status)
            cal_rows.append(row)
            register_key(keys, row[id_col], url, doi, title)
            added += 1
            print(f"Agregado {row[id_col]} [{row[headers.index('Estado')]} | {row[headers.index('Tipo')]}]: {title[:70]}")

    if args.merge_xlsx:
        local_sheets = parse_xlsx(args.merge_xlsx)
        local_cal = local_sheets.get("Calendario Editorial", [])
        if local_cal:
            l_headers = local_cal[0]
            l_idx = {h: i for i, h in enumerate(l_headers)}
            for lr in local_cal[1:]:
                def lget(name):
                    i = l_idx.get(name, -1)
                    return lr[i].strip() if 0 <= i < len(lr) else ""

                art_id = lget("ID")
                url = lget("Enlace fuente original")
                doi = lget("DOI / Identificador")
                title = lget("Título editorial propuesto")
                if not title and not url:
                    continue
                if is_duplicate(keys, art_id, url, doi, title):
                    skipped += 1
                    continue
                estado = lget("Estado") or default_status
                notas = lget("Notas de Vale (ediciones / cambios)")
                if args.promote_review_to_authorized and estado.lower() == "revisar" and not notas:
                    estado = default_status
                max_id = max(max_id, parse_id_num(art_id))
                row_dict = {h: lget(h) for h in headers}
                row_dict["Estado"] = estado
                row_dict["Fecha"] = normalize_excel_date(row_dict.get("Fecha", ""))
                row_dict["Hora (AR/UY)"] = normalize_excel_time(row_dict.get("Hora (AR/UY)", ""))
                if not row_dict.get("ID"):
                    max_id += 1
                    row_dict["ID"] = f"ART-{max_id:03d}"
                new_row = [row_dict.get(h, "") for h in headers]
                cal_rows.append(new_row)
                register_key(keys, row_dict["ID"], url, doi, title)
                added += 1
                print(f"Fusionado {row_dict['ID']} [{estado} | {row_dict.get('Tipo', '')}]: {title[:70]}")

    if sug_rows:
        for r in sug_rows[1:]:
            while len(r) < len(sug_rows[0]):
                r.append("")

    reg_rows = build_rules_rows(config)
    write_xlsx(out_xlsx, cal_rows, sug_rows, reg_rows, headers)
    print(
        f"OK: {out_xlsx} ({len(cal_rows) - 1} filas totales; agregadas/fusionadas={added}, omitidas/duplicadas={skipped}, fuentes_reglas={len(config.get('whitelistedSources', []))})"
    )


if __name__ == "__main__":
    main()
