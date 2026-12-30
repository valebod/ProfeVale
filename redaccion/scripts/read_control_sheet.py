#!/usr/bin/env python3
"""
redaccion/scripts/read_control_sheet.py
Lee el archivo .xlsx exportado de Google Sheets (Control Editorial · Artículos IA)
usando únicamente la biblioteca estándar de Python (zipfile + xml.etree.ElementTree),
sin dependencias externas.

Devuelve JSON estructurado con:
- due_to_publish: filas con Estado='Autorizado', fecha/hora <= ahora (AR/UY UTC-3),
  ordenadas primero por prioridad ('Inmediata' antes que 'Atemporal') y luego por fecha/hora.
- needs_update: filas con Estado='Actualizar'
- needs_archive: filas con Estado='Archivar'
- paused_or_review: filas con Estado='Revisar' o 'Pausar'
- pending_suggestions: filas de la pestaña 'Sugerencias de Vale' con Estado='Pendiente'
"""

import json
import os
import sys
import zipfile
import xml.etree.ElementTree as ET
from datetime import datetime, timezone, timedelta

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
CONFIG_PATH = os.path.join(os.path.dirname(SCRIPT_DIR), "config", "newsroom.config.json")

NS = {"main": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}


def col_to_idx(col_ref: str) -> int:
    letters = "".join(c for c in col_ref if c.isalpha()).upper()
    idx = 0
    for ch in letters:
        idx = idx * 26 + (ord(ch) - ord("A") + 1)
    return idx - 1


def parse_xlsx(path: str) -> dict:
    sheets = {}
    with zipfile.ZipFile(path, "r") as z:
        shared = []
        if "xl/sharedStrings.xml" in z.namelist():
            root = ET.fromstring(z.read("xl/sharedStrings.xml"))
            for si in root.findall("main:si", NS):
                text = "".join(t.text or "" for t in si.findall(".//main:t", NS))
                shared.append(text)

        wb_root = ET.fromstring(z.read("xl/workbook.xml"))
        rels_root = ET.fromstring(z.read("xl/_rels/workbook.xml.rels"))
        rel_map = {
            rel.attrib["Id"]: rel.attrib["Target"]
            for rel in rels_root
            if "Id" in rel.attrib and "Target" in rel.attrib
        }

        for sheet_el in wb_root.findall(".//main:sheets/main:sheet", NS):
            name = sheet_el.attrib["name"]
            r_id = sheet_el.attrib.get(
                "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id"
            )
            target = rel_map.get(r_id, "")
            if not target:
                continue
            xml_path = target if target.startswith("xl/") else f"xl/{target.lstrip('/')}"
            if xml_path not in z.namelist():
                continue

            s_root = ET.fromstring(z.read(xml_path))
            rows = []
            for row_el in s_root.findall(".//main:sheetData/main:row", NS):
                row_vals = {}
                max_col = -1
                for c in row_el.findall("main:c", NS):
                    ref = c.attrib.get("r", "")
                    idx = col_to_idx(ref) if ref else max_col + 1
                    max_col = max(max_col, idx)
                    c_type = c.attrib.get("t", "")
                    val = ""
                    if c_type == "s":
                        v_el = c.find("main:v", NS)
                        if v_el is not None and v_el.text is not None:
                            val = shared[int(v_el.text)]
                    elif c_type == "inlineStr":
                        val = "".join(t.text or "" for t in c.findall(".//main:t", NS))
                    else:
                        v_el = c.find("main:v", NS)
                        if v_el is not None and v_el.text is not None:
                            val = v_el.text
                    row_vals[idx] = val.strip()

                if max_col >= 0:
                    arr = [row_vals.get(i, "") for i in range(max_col + 1)]
                    if any(cell != "" for cell in arr):
                        rows.append(arr)
            sheets[name] = rows
    return sheets


def rows_to_dicts(rows):
    if len(rows) < 2:
        return []
    headers = [h.strip() for h in rows[0]]
    out = []
    for r in rows[1:]:
        d = {headers[i]: (r[i] if i < len(r) else "") for i in range(len(headers)) if headers[i]}
        if any(v for v in d.values()):
            out.append(d)
    return out


EXCEL_EPOCH = datetime(1899, 12, 30)


def normalize_excel_date(val: str) -> str:
    s = (val or "").strip()
    if not s:
        return ""
    if len(s) == 10 and s[4] == "-" and s[7] == "-":
        return s
    try:
        num = float(s)
        if 30000 <= num <= 70000:
            return (EXCEL_EPOCH + timedelta(days=int(num))).strftime("%Y-%m-%d")
    except ValueError:
        pass
    return s


def normalize_excel_time(val: str) -> str:
    s = (val or "").strip()
    if not s:
        return ""
    if ":" in s:
        parts = s.split(":")
        return f"{int(parts[0]):02d}:{int(parts[1]):02d}"
    try:
        num = float(s)
        if 0 <= num < 1:
            total_min = round(num * 24 * 60)
            return f"{total_min // 60:02d}:{total_min % 60:02d}"
    except ValueError:
        pass
    return s


def parse_dt(date_str: str, hour_str: str):
    d = normalize_excel_date(date_str)
    h = normalize_excel_time(hour_str) or "08:00"
    try:
        return datetime.strptime(f"{d} {h[:5]}", "%Y-%m-%d %H:%M")
    except ValueError:
        return None


def main():
    if len(sys.argv) < 2:
        print("Uso: read_control_sheet.py <archivo.xlsx>", file=sys.stderr)
        sys.exit(1)

    sheets = parse_xlsx(sys.argv[1])
    cal_rows = rows_to_dicts(sheets.get("Calendario Editorial", []))
    sug_rows = rows_to_dicts(sheets.get("Sugerencias de Vale", []))

    now_ar = datetime.now(timezone(timedelta(hours=-3))).replace(tzinfo=None)
    today_str = now_ar.strftime("%Y-%m-%d")

    win_cfg = {
        "normalPerDay": 2,
        "maxPerDay": 4,
        "backlogThreshold": 50,
        "urgentOverflowTrigger": 2,
    }
    try:
        with open(CONFIG_PATH, "r", encoding="utf-8") as f:
            cfg = json.load(f)
            win_cfg.update(cfg.get("googleWorkspace", {}).get("publishWindow", {}))
    except OSError:
        pass

    normal_cap = int(win_cfg.get("normalPerDay", 2))
    max_cap = int(win_cfg.get("maxPerDay", 4))
    backlog_threshold = int(win_cfg.get("backlogThreshold", 50))
    urgent_trigger = int(win_cfg.get("urgentOverflowTrigger", 2))

    published_today_rows = [
        r
        for r in cal_rows
        if r.get("Estado", "").strip().lower() == "publicado"
        and normalize_excel_date(r.get("Fecha", "")) == today_str
    ]
    published_today = len(published_today_rows)
    urgent_published_today = sum(
        1 for r in published_today_rows if r.get("Tipo", "").strip().lower() == "inmediata"
    )
    pending_authorized_total = sum(
        1 for r in cal_rows if r.get("Estado", "").strip().lower() == "autorizado"
    )

    due = []
    needs_update = []
    needs_archive = []
    paused_or_review = []

    for r in cal_rows:
        estado = r.get("Estado", "").strip().lower()
        if estado == "autorizado":
            dt = parse_dt(r.get("Fecha", ""), r.get("Hora (AR/UY)", ""))
            if dt and dt <= now_ar:
                due.append(r)
        elif estado == "actualizar":
            needs_update.append(r)
        elif estado == "archivar":
            needs_archive.append(r)
        elif estado in ("revisar", "pausar"):
            paused_or_review.append(r)

    # Prioridad estricta: Inmediata primero, luego Atemporal, luego por fecha/hora
    due.sort(
        key=lambda r: (
            0 if r.get("Tipo", "").strip().lower() == "inmediata" else 1,
            normalize_excel_date(r.get("Fecha", "")) or "9999-12-31",
            normalize_excel_time(r.get("Hora (AR/UY)", "")) or "23:59",
        )
    )

    urgent_due_count = sum(
        1 for r in due if r.get("Tipo", "").strip().lower() == "inmediata"
    )
    urgent_total_today = urgent_published_today + urgent_due_count

    if pending_authorized_total > backlog_threshold:
        effective_daily_cap = max_cap
        daily_cap_reason = f"acumulados ({pending_authorized_total}) > {backlog_threshold}"
    elif urgent_total_today >= urgent_trigger:
        effective_daily_cap = max_cap
        daily_cap_reason = f"múltiples urgentes Inmediata ({urgent_total_today})"
    else:
        effective_daily_cap = normal_cap
        daily_cap_reason = f"ritmo normal ({normal_cap}/día)"

    pending_suggestions = [
        r for r in sug_rows if r.get("Estado", "").strip().lower() in ("pendiente", "")
        and (r.get("Tema o noticia", "").strip() or r.get("URL opcional", "").strip())
    ]

    visual_scenes = [
        {
            "id": r.get("ID", ""),
            "fecha": normalize_excel_date(r.get("Fecha", "")),
            "estado": r.get("Estado", ""),
            "titulo": r.get("Título editorial propuesto", ""),
            "escena_y_prompt": r.get("Escena visual / Prompt de portada", ""),
        }
        for r in cal_rows
        if r.get("Escena visual / Prompt de portada", "").strip()
    ]
    visual_scenes.sort(key=lambda x: (x["fecha"], x["id"]), reverse=True)

    result = {
        "checked_at_ar_uy": now_ar.strftime("%Y-%m-%d %H:%M"),
        "published_today": published_today,
        "normal_daily_cap": normal_cap,
        "max_daily_cap": max_cap,
        "effective_daily_cap": effective_daily_cap,
        "daily_cap_reason": daily_cap_reason,
        "daily_cap_remaining": max(0, effective_daily_cap - published_today),
        "pending_authorized_total": pending_authorized_total,
        "urgent_due_count": urgent_due_count,
        "due_to_publish": due,
        "needs_update": needs_update,
        "needs_archive": needs_archive,
        "paused_or_review": paused_or_review,
        "pending_suggestions": pending_suggestions,
        "recent_visual_scenes": visual_scenes[:15],
    }
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
