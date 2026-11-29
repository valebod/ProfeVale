#!/usr/bin/env python3
"""
redaccion/scripts/update_sheet_with_drafts.py
Preserva cualquier cambio manual de Vale en el Google Sheet exportado (fechas, horas,
estados, notas, Sugerencias de Vale) y rellena la columna 'Borrador editable (Google Doc)'
con el enlace real de cada borrador generado (ART-004 .. ART-033), produciendo un .xlsx
listo para actualizar el Google Sheet en su lugar (sin cambiar el link).
"""

import json
import os
import sys
import zipfile
from xml.sax.saxutils import escape

from read_control_sheet import parse_xlsx
from generate_control_sheet import build_sheet_xml, STYLES_XML

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LINKS_PATH = os.path.join(ROOT, "exports", "borradores-gdocs", "doc-links.json")
OUT_XLSX = os.path.join(ROOT, "exports", "Control-Editorial-Articulos-IA.xlsx")


def main():
    if len(sys.argv) < 2:
        print("Uso: update_sheet_with_drafts.py <sheet-actual-exportado.xlsx>", file=sys.stderr)
        sys.exit(1)

    current_xlsx = sys.argv[1]
    sheets = parse_xlsx(current_xlsx)
    with open(LINKS_PATH, "r", encoding="utf-8") as f:
        doc_links = json.load(f)

    cal_rows = sheets.get("Calendario Editorial", [])
    sug_rows = sheets.get("Sugerencias de Vale", [])
    reg_rows = sheets.get("Fuentes y Reglas", [])

    if not cal_rows:
        raise RuntimeError("No se encontró la pestaña 'Calendario Editorial'.")

    headers = cal_rows[0]
    id_col = headers.index("ID") if "ID" in headers else 0
    doc_col = (
        headers.index("Borrador editable (Google Doc)")
        if "Borrador editable (Google Doc)" in headers
        else 13
    )

    updated_count = 0
    for r in cal_rows[1:]:
        while len(r) < len(headers):
            r.append("")
        art_id = r[id_col].strip()
        if art_id in doc_links and doc_links[art_id]:
            r[doc_col] = doc_links[art_id]
            updated_count += 1
        if art_id == "ART-033":
            for i, cell in enumerate(r):
                if "2608.04351" in cell:
                    r[i] = cell.replace("2608.04351", "2608.05115")

    cal_widths = [10, 14, 13, 18, 13, 13, 44, 24, 46, 26, 40, 26, 38, 52, 32, 42]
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

    with zipfile.ZipFile(OUT_XLSX, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("[Content_Types].xml", content_types)
        z.writestr("_rels/.rels", root_rels)
        z.writestr("xl/workbook.xml", workbook_xml)
        z.writestr("xl/_rels/workbook.xml.rels", wb_rels)
        z.writestr("xl/styles.xml", STYLES_XML)
        z.writestr("xl/worksheets/sheet1.xml", sheet1_xml)
        z.writestr("xl/worksheets/sheet2.xml", sheet2_xml)
        z.writestr("xl/worksheets/sheet3.xml", sheet3_xml)

    print(f"Planilla actualizada preservando cambios de Vale: {updated_count} enlaces de borradores cargados en {OUT_XLSX}")


if __name__ == "__main__":
    main()
