#!/usr/bin/env python3
"""
redaccion/scripts/generate_control_sheet.py
Genera un libro Excel (.xlsx) válido con 3 pestañas, encabezados congelados,
colores institucionales de ProfeVale.IA y validaciones desplegables nativas
(compatibles al importar como Google Sheet nativo en Google Drive).
"""

import json
import os
import zipfile
from datetime import date, timedelta
from xml.sax.saxutils import escape

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ATEMP_PATH = os.path.join(ROOT, "queue", "atemporales-30.json")
OUT_XLSX = os.path.join(ROOT, "exports", "Control-Editorial-Articulos-IA.xlsx")

TRANSMEDIA_DOC_URL = "https://docs.google.com/document/d/1v6Up0aI-9LcyqdOSrN4zstQf2lqO4hZVVrljho0SX_k/edit"

PUBLISHED_ROWS = [
    [
        "ART-001", "Publicado", "Inmediata", "1 - Alta (Titular)", "2026-11-29", "09:00",
        "La brecha de confianza en la IA: por qué quienes la diseñan festejan mientras la escuela y la calle dudan",
        "Sesgos y Derechos Digitales",
        "Auto con volante automático y cocina sin manual: brecha de 50 puntos entre expertos (73 %) y ciudadanía (23 %) + 80 % alumnos vs. 6 % docentes con reglas claras.",
        "Stanford HAI",
        "Artificial Intelligence Index Report 2026",
        "10.48550/arXiv.2606.15708",
        "https://hai.stanford.edu/ai-index/2026-ai-index-report",
        TRANSMEDIA_DOC_URL,
        "",
        "https://profevale.com.ar/articulos/brecha-confianza-ia-trabajo-escuela-stanford-2026/"
    ],
    [
        "ART-002", "Publicado", "Atemporal", "2 - Normal", "2026-11-27", "13:00",
        "Infancias y chatbots: por qué la UNESCO propone esperar hasta los 13 años para usar IA de forma independiente",
        "Infancias y Educación",
        "Metáfora de la plaza y la hornalla de la cocina: por qué los menores de 13 años requieren acompañamiento adulto y protección de datos.",
        "UNESCO Digital Ethics & AI Guidelines",
        "Guidance for generative AI in education and research (Miao & Holmes, 2023)",
        "10.54675/EWZM9535",
        "https://unesdoc.unesco.org/ark:/48223/pf0000386693",
        TRANSMEDIA_DOC_URL,
        "",
        "https://profevale.com.ar/articulos/infancias-y-chatbots-por-que-unesco-propone-esperar-hasta-los-13/"
    ],
    [
        "ART-003", "Publicado", "Atemporal", "2 - Normal", "2026-11-24", "18:00",
        "Cuando el jefe es un algoritmo: qué revela AlgorithmWatch sobre la vigilancia en el trabajo y la dignidad humana",
        "Trabajo y Dignidad Humana",
        "Cronómetro invisible en oficinas y panaderías: gigificación del trabajo tradicional a la luz de Rerum Novarum y Magnifica Humanitas.",
        "AlgorithmWatch",
        "Data Practices and Surveillance in the World of Work (Chiusi, 2023)",
        "watchdog:algorithmwatch-surveillance-work-2023",
        "https://algorithmwatch.org/en/study-data-practices-surveillance-work/",
        TRANSMEDIA_DOC_URL,
        "",
        "https://profevale.com.ar/articulos/cuando-el-jefe-es-un-algoritmo-vigilancia-y-dignidad-del-trabajo/"
    ],
]


def col_letter(n: int) -> str:
    res = ""
    while n > 0:
        n, rem = divmod(n - 1, 26)
        res = chr(65 + rem) + res
    return res


def build_sheet_xml(rows, col_widths, validations=None, header_style=1):
    lines = [
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
        '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">',
        '  <sheetViews><sheetView workbookViewId="0">',
        '    <pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/>',
        '  </sheetView></sheetViews>',
        '  <sheetFormatPr defaultRowHeight="24"/>',
        '  <cols>',
    ]
    for idx, w in enumerate(col_widths, start=1):
        lines.append(f'    <col min="{idx}" max="{idx}" width="{w}" customWidth="1"/>')
    lines.append('  </cols>')
    lines.append('  <sheetData>')

    for r_idx, row in enumerate(rows, start=1):
        row_ht = ' ht="30" customHeight="1"' if r_idx == 1 else ' ht="42" customHeight="1"'
        lines.append(f'    <row r="{r_idx}"{row_ht}>')
        for c_idx, val in enumerate(row, start=1):
            ref = f"{col_letter(c_idx)}{r_idx}"
            if r_idx == 1:
                style = header_style
            else:
                # Resalte semántico para columna Estado (col 2 en Calendario)
                s_val = str(val).strip()
                if c_idx == 2 and s_val == "Publicado":
                    style = 4
                elif c_idx == 2 and s_val == "Autorizado":
                    style = 3
                elif c_idx == 2 and s_val in ("Revisar", "Pausar"):
                    style = 5
                else:
                    style = 2 if r_idx % 2 == 0 else 6
            txt = escape(str(val if val is not None else ""))
            lines.append(
                f'      <c r="{ref}" t="inlineStr" s="{style}"><is><t xml:space="preserve">{txt}</t></is></c>'
            )
        lines.append('    </row>')

    lines.append('  </sheetData>')

    if validations:
        lines.append(f'  <dataValidations count="{len(validations)}">')
        for sqref, formula in validations:
            lines.append(
                f'    <dataValidation type="list" allowBlank="1" showInputMessage="1" showErrorMessage="1" sqref="{sqref}">'
                f'<formula1>"{escape(formula)}"</formula1></dataValidation>'
            )
        lines.append('  </dataValidations>')

    lines.append('</worksheet>')
    return "\n".join(lines)


STYLES_XML = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="4">
    <font><sz val="10"/><color rgb="FF13263A"/><name val="Arial"/></font>
    <font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="Arial"/></font>
    <font><b/><sz val="10"/><color rgb="FF0B2D4A"/><name val="Arial"/></font>
    <font><b/><sz val="10"/><color rgb="FF3F6212"/><name val="Arial"/></font>
  </fonts>
  <fills count="7">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF005388"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFAF7F2"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFE8F2F9"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFEDF6DE"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFFF0E2"/><bgColor indexed="64"/></patternFill></fill>
  </fills>
  <borders count="2">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border>
      <left style="thin"><color rgb="FFD5CFC4"/></left>
      <right style="thin"><color rgb="FFD5CFC4"/></right>
      <top style="thin"><color rgb="FFD5CFC4"/></top>
      <bottom style="thin"><color rgb="FFD5CFC4"/></bottom>
      <diagonal/>
    </border>
  </borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="7">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="top" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="2" fillId="4" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="3" fillId="5" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="2" fillId="6" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="top" wrapText="1"/></xf>
  </cellXfs>
</styleSheet>
"""


def main():
    with open(ATEMP_PATH, "r", encoding="utf-8") as f:
        atemp = json.load(f)

    # Programar los 30 atemporales a partir de mañana (2026-11-30) en ritmo Opción A:
    # 3 atemporales/día a las 09:00, 13:00 y 18:00 (dejando 08:00 y 11:00 libres para Inmediatas del día)
    start_day = date(2026, 11, 30)
    slots = ["09:00", "13:00", "18:00"]

    cal_headers = [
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
    ]
    cal_rows = [cal_headers] + PUBLISHED_ROWS

    for idx, item in enumerate(atemp):
        day_offset = idx // len(slots)
        slot_hour = slots[idx % len(slots)]
        pub_date = (start_day + timedelta(days=day_offset)).isoformat()
        cal_rows.append([
            item["id"],
            "Autorizado",
            item["tipo"],
            item["prioridad"],
            pub_date,
            slot_hour,
            item["titulo"],
            item["categoria"],
            item["angulo"],
            item["fuente"],
            item["titulo_fuente"],
            item["doi"],
            item["url"],
            "Pendiente de redacción automática (06:00)",
            "",
            "",
        ])

    cal_widths = [10, 14, 13, 18, 13, 13, 44, 24, 46, 26, 40, 26, 38, 36, 32, 42]
    cal_validations = [
        ("B2:B200", "Autorizado,Revisar,Pausar,Publicado,Actualizar,Archivar"),
        ("C2:C200", "Inmediata,Atemporal"),
        ("D2:D200", "1 - Alta (Titular),2 - Normal,3 - Reserva"),
    ]

    # Pestaña 2: Sugerencias de Vale
    sug_headers = [
        "Fecha de carga",
        "Tema o noticia",
        "URL opcional",
        "Tipo",
        "Prioridad",
        "Fecha deseada (opcional)",
        "Hora deseada (opcional)",
        "Enfoque o nota de Vale",
        "Estado",
        "Fuente verificada hallada (lista blanca)",
    ]
    sug_rows = [
        sug_headers,
        [
            "2026-11-29",
            "(Ejemplo) IA y clonación de voz en estafas por WhatsApp en Argentina",
            "",
            "Inmediata",
            "1 - Alta (Titular)",
            "",
            "08:00",
            "Me gustaría bajarlo a consejos prácticos para madres, padres y abuelos. (Podés sobrescribir esta fila)",
            "Pendiente",
            "",
        ],
        [
            "2026-11-29",
            "(Ejemplo) Uso de IA para corregir exámenes escolares: riesgos y límites éticos",
            "",
            "Atemporal",
            "2 - Normal",
            "",
            "13:00",
            "Enfoque para docentes de primaria y secundaria. (Podés sobrescribir esta fila)",
            "Pendiente",
            "",
        ],
    ]
    sug_widths = [15, 42, 34, 14, 18, 20, 18, 42, 22, 38]
    sug_validations = [
        ("D2:D200", "Inmediata,Atemporal"),
        ("E2:E200", "1 - Alta (Titular),2 - Normal,3 - Reserva"),
        ("I2:I200", "Pendiente,En investigación,Convertido a borrador,Sin fuente verificada"),
    ]

    # Pestaña 3: Fuentes y Reglas
    reglas_rows = [
        ["Bloque", "Detalle operativo"],
        ["Ritmo diario (Opción A)", "06:00 (AR/UY): busca novedades en las 7 fuentes verificadas y procesa primero la pestaña 'Sugerencias de Vale'. Carga borradores propuestos en 'Calendario Editorial' con Estado = 'Autorizado'."],
        ["Publicación horaria", "Entre 08:00 y 20:00 (AR/UY), revisa la planilla cada hora. Prioriza 'Inmediata' por la mañana y distribuye 'Atemporal' el resto del día (tope sugerido: 3 a 5 artículos diarios)."],
        ["Cambiar fechas / horas / prioridad", "Podés editar libremente Fecha, Hora (AR/UY), Tipo o Prioridad directamente en 'Calendario Editorial'. El publicador respeta siempre tus cambios."],
        ["Revisar o Pausar antes de salir", "Cambiá Estado a 'Revisar' o 'Pausar'. Ese artículo queda congelado hasta que vuelvas a poner 'Autorizado'."],
        ["Modificar antes o después de publicar", "Editá el borrador en el Google Doc vinculado (o dejá instrucciones en 'Notas de Vale') y poné Estado = 'Actualizar' (si ya está publicado) o 'Autorizado' (si estaba en Revisar)."],
        ["Archivar un artículo publicado", "Cambiá Estado a 'Archivar'. El motor mueve el archivo a redaccion/archivo/, lo retira de /articulos/, RSS y sitemap.xml, y crea una redirección 301 limpia sin errores 404."],
        ["Fuente 1 (Lista Blanca)", "AlgorithmWatch — https://algorithmwatch.org"],
        ["Fuente 2 (Lista Blanca)", "Ada Lovelace Institute — https://www.adalovelaceinstitute.org"],
        ["Fuente 3 (Lista Blanca)", "UNESCO Digital Ethics & AI Guidelines — https://unesdoc.unesco.org"],
        ["Fuente 4 (Lista Blanca)", "arXiv (cs.CY y cs.AI) — https://arxiv.org"],
        ["Fuente 5 (Lista Blanca)", "ACM FAccT Conference Papers — https://dl.acm.org / https://facctconference.org"],
        ["Fuente 6 (Lista Blanca)", "Stanford HAI — https://hai.stanford.edu"],
        ["Fuente 7 (Lista Blanca)", "AI Ethics Lab — https://aiethicslab.com"],
    ]
    reglas_widths = [32, 95]

    sheet1_xml = build_sheet_xml(cal_rows, cal_widths, cal_validations)
    sheet2_xml = build_sheet_xml(sug_rows, sug_widths, sug_validations)
    sheet3_xml = build_sheet_xml(reglas_rows, reglas_widths)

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

    os.makedirs(os.path.dirname(OUT_XLSX), exist_ok=True)
    with zipfile.ZipFile(OUT_XLSX, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("[Content_Types].xml", content_types)
        z.writestr("_rels/.rels", root_rels)
        z.writestr("xl/workbook.xml", workbook_xml)
        z.writestr("xl/_rels/workbook.xml.rels", wb_rels)
        z.writestr("xl/styles.xml", STYLES_XML)
        z.writestr("xl/worksheets/sheet1.xml", sheet1_xml)
        z.writestr("xl/worksheets/sheet2.xml", sheet2_xml)
        z.writestr("xl/worksheets/sheet3.xml", sheet3_xml)

    print(f"Planilla generada con éxito: {OUT_XLSX} ({len(cal_rows) - 1} artículos en Calendario Editorial)")


if __name__ == "__main__":
    main()
