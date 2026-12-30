# Motor de Redacción Automatizada · ProfeVale.IA

Sistema modular de curaduría, validación estricta de fuentes, publicación estática (Cloudflare Pages) y exportación transmedia (ElevenLabs + Social Reels + Google Docs) para **`profevale.com.ar/notas/`**.

## Arquitectura modular

```text
ProfeVale/
├── _headers                                # Seguridad y caché para Cloudflare Pages
├── sitemap.xml                             # Actualizado automáticamente en cada build
├── .github/workflows/newsroom-pipeline.yml # Curaduría programada (lunes y jueves) + CI build
├── notas/                                  # Salida estática lista para Cloudflare Pages
│   ├── index.html                          # Portada de Redacción con buscador y filtros
│   ├── feed.xml                            # RSS 2.0
│   ├── articles.json                       # Manifiesto JSON (integrable con ValeBot / RAG)
│   ├── assets/redaccion.css & .js          # Estilos WCAG AA/AAA + interactividad progresiva
│   ├── img/                                # Ilustraciones realistas (Nano Banana Pro · editorial-35mm)
│   └── <slug>/index.html                   # Páginas individuales con JSON-LD y Kit Transmedia
└── redaccion/
    ├── config/newsroom.config.json         # Lista blanca de fuentes verificadas (37), categorías y guardrails
    ├── content/articulos/*.md              # Artículos fuente en Markdown + YAML + bloques transmedia
    ├── lib/
    │   ├── markdown.mjs                    # Parser YAML, extractor de secciones y Markdown->HTML seguro
    │   ├── sources.mjs                     # Verificador estricto de dominios y DOI / arXiv / Watchdog
    │   └── widgets.mjs                     # Widgets interactivos (Chart.js + tabla accesible / matrices)
    ├── scripts/
    │   ├── curate.mjs                      # Ingesta RSS/Atom/Crossref SOLO desde las fuentes validadas en lista blanca
    │   ├── validate.mjs                    # Gatekeeper editorial (bloquea publicación ante fallas)
    │   ├── build.mjs                       # Generador estático cero dependencias npm
    │   └── export-transmedia.mjs           # Exporta guiones ElevenLabs + Reels a Markdown para Google Docs
    ├── queue/                              # Salida de curaduría (candidates.json + editorial-brief.md)
    └── exports/                            # Paquete transmedia listo para Google Docs
```

## Flujo de trabajo

1. **Curar fuentes verificadas (solo lista blanca):**
   ```bash
   node redaccion/scripts/curate.mjs
   ```
   Genera `redaccion/queue/candidates.json` y `redaccion/queue/editorial-brief.md`.

2. **Validar reglas editoriales y de fuentes:**
   ```bash
   node redaccion/scripts/validate.mjs
   ```
   Rechaza automáticamente cualquier artículo que:
   - Enlace a un dominio fuera de las fuentes verificadas en lista blanca definidas en `redaccion/config/newsroom.config.json` (organismos internacionales, universidades, revistas científicas, Santa Sede / Vaticano, Argentina y América Latina).
   - Carezca de DOI válido, arXiv ID o identificador verificado de observatorio.
   - Supere 450 palabras en el desglose sin dividirse en `### Parte 1` y `### Parte 2`.
   - Omita las dos leyendas de transparencia obligatorias o el paquete transmedia.
   - Contenga frases sensacionalistas o clickbait.

2b. **Revisión final de veracidad (obligatoria, antes de publicar):**
   El validador revisa formato y dominios, pero no si lo que dice el texto es verdad. Antes de pasar un artículo a `status: "published"`:
   - Releer cada cifra, fecha, nombre, país y ejemplo contra la fuente original (abstract, informe o PDF), no contra resúmenes ni memoria.
   - Confirmar que el DOI / arXiv ID exista de verdad. Si no existe, usar `watchdog:` y el enlace oficial.
   - Aclarar el alcance de cada dato (por ejemplo "en EE. UU.", "entre docentes de escuelas con política").
   - Separar lo que dice la fuente de lo que es consejo propio de ProfeVale.
   - Revisar también el guion de voz, el reel y el texto del gráfico, que repiten los datos.
   - Etiquetas honestas: "Con gráfico interactivo" solo si hay gráfico real.
   - Imágenes: realistas (sin plastilina), sin personas reales reconocibles, objetos o escenas cuando no haga falta una persona, y la leyenda "Imagen generada con IA".

3. **Compilar el sitio estático para Cloudflare Pages:**
   ```bash
   node redaccion/scripts/build.mjs
   ```

4. **Exportar guiones transmedia (ElevenLabs + Social Reel) para Google Docs:**
   ```bash
   node redaccion/scripts/export-transmedia.mjs
   ```
   Luego se sincroniza con Google Docs usando:
   ```bash
   gdocs mutate import-md redaccion/exports/transmedia-pack-gdocs.md --title "ProfeVale.IA · Guiones Transmedia (Ética e IA)"
   ```

## Despliegue y publicación automática en la nube (GitHub Actions + Cloudflare Pages)

- **Workflow programado:** `.github/workflows/publish-scheduled.yml` ejecuta `node redaccion/scripts/publish-scheduled.mjs` cada hora entre las 08:15 y las 20:15 (AR/UY), valida con `validate.mjs`, compila con `build.mjs` y hace `git push` a `main` para disparar Cloudflare Pages aun con la computadora apagada.
- **Modo sin secretos (listo para usar):** publica automáticamente artículos revisados con `status: "scheduled"` (y fecha/hora cumplida en `publish_at` o `date`) que ya tengan su imagen realista en `articulos/img/`.
- **Modo conectado a Google Sheets (opcional):** agregando el secret `GOOGLE_SERVICE_ACCOUNT_JSON` en GitHub (cuenta de servicio compartida como editora en la planilla de Control Editorial), lee `Autorizado`/`Pausar`/`Revisar`/`Archivar` en vivo y actualiza `Estado = Publicado` y `URL publicada` automáticamente tras cada publicación.
- **Build command (Cloudflare Pages):** `node redaccion/scripts/validate.mjs && node redaccion/scripts/build.mjs`
- **Build output directory:** `.` (raíz del repositorio `ProfeVale`)
- **Node version:** `20` o `22` (cero `npm install` necesario).

## Sitio multiidioma estático (ES · EN · IT · FR)

> **Regla fija (Vale, 11/12/2026): todo cambio en la web se hace en los 4 idiomas (ES, EN, IT, FR).** Textos, artículos, FAQ, JSON-LD, legales y sitemap. Nunca se publica un cambio solo en español. La portada no se edita en `/index.html` a mano: se edita `redaccion/home/template.html` y los 4 `redaccion/home/i18n/*.json`, y se recompila con `node redaccion/scripts/build-home.mjs`.

`build.mjs` compila automáticamente todo el sitio en **español (predeterminado), inglés, italiano y francés**, compartiendo las mismas imágenes, videos y estilos:

- **Portada principal:** fuente única en `redaccion/home/template.html` + textos en `redaccion/home/i18n/{es,en,it,fr}.json` → compila `/index.html`, `/en/index.html`, `/it/index.html` y `/fr/index.html` (medios compartidos en `assets/home/`).
- **Artículos IA:** fuente en español en `redaccion/content/articulos/*.md` + traducciones en `redaccion/content/translations/{en,it,fr}/<slug>.json` + diccionario UI en `redaccion/lib/i18n.mjs` → compila `/articulos/`, `/articulos/en/`, `/articulos/it/`, `/articulos/fr/`, cada nota individual, 4 feeds RSS, 4 `articles.json` y `sitemap.xml` con etiquetas `hreflang`.
- **Detección automática y selector:** en las URLs en español por defecto, si el navegador del visitante tiene como idioma inglés, italiano o francés (y no es un buscador ni eligió manualmente otro idioma), redirige automáticamente a su idioma; el selector `ES · EN · IT · FR` del encabezado cambia de idioma en la misma página y recuerda la elección en `localStorage` (`pv_lang`).
- **Control de desincronización:** `validate.mjs` compara el `source_hash` de cada artículo en español contra sus JSON en `en`, `it` y `fr` y avisa si alguna traducción quedó desactualizada tras una edición.

> Reglas completas de verificación para agentes (Antigravity y otros): `.agent/rules/verificacion-articulos.md`.
