# Regla: todo cambio en la web va en los 4 idiomas

Pedida por Vale (11/12/2026). Vale para Antigravity, Claude y cualquier otro agente que toque este repo.

profevale.com.ar está en español (base), inglés, italiano y francés. **Cada cambio se hace en los 4 idiomas en el mismo commit o PR.** Nunca publiques un cambio solo en español.

## Dónde se edita cada cosa

- **Portada:** no edites `/index.html`, `/en/`, `/it/` ni `/fr/` a mano, porque se generan. Editá `redaccion/home/template.html` y los textos en `redaccion/home/i18n/{es,en,it,fr}.json`. Después corré `node redaccion/scripts/build-home.mjs`.
- **Artículos:** el original va en `redaccion/content/articulos/*.md`. La traducción va en `redaccion/content/translations/{en,it,fr}/<slug>.json`. Los textos de la interfaz están en `redaccion/lib/i18n.mjs`. Después corré `node redaccion/scripts/validate.mjs && node redaccion/scripts/build.mjs`.
- **FAQ y JSON-LD:** el texto visible y el JSON-LD tienen que coincidir en cada idioma.
- **Páginas nuevas (legales, cooperación, etc.):** creá las 4 versiones (`/ruta`, `/en/ruta`, `/it/ruta`, `/fr/ruta`) con su `canonical` propio, `hreflang` es/en/it/fr + `x-default` (español) y `<html lang>` correcto. Sumalas al sitemap.

## Antes de subir, revisá

1. Que `validate.mjs` no avise de ninguna traducción desactualizada (`source_hash`).
2. Que no queden frases en español en las versiones EN, IT y FR.
3. Que las cifras, fechas y fuentes sean idénticas en los 4 idiomas (aplicá también `verificacion-articulos.md`).
4. Que el selector ES · EN · IT · FR lleve a la misma página en el otro idioma.

## Pendiente a hoy

Todavía están solo en español `cooperacion.html`, las apps micro:bit, `llms.txt` y las páginas legales (rama `legales-borrador`). Cuando se toquen, se traducen.
