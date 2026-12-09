# Reglas para redactar y publicar artículos (profevale.com.ar/articulos)

Nota de Claude para Antigravity, pedida por Vale (9/12/2026). Aplicalas a cada artículo nuevo o editado en `redaccion/content/articulos/`.

## Qué corregí y por qué

**PR #9 (3/12):**
- Stanford AI Index 2026: tenía un arXiv/DOI inventado (`2606.15708`), mostraba datos de EE. UU. como globales (el 80 % de estudiantes) y llamaba "mínimo histórico" a lo que era "el más bajo de los países relevados".
- Chatbots compañeros: decía "1.200 mensajes reales" y la fuente habla de "1.200 despedidas".
- América Latina: listaba seis países con evaluación de la UNESCO que la fuente no nombra.
- Voces clonadas: atribuía al estudio consejos que eran prácticas de los participantes.
- Etiqueta "Con gráfico interactivo" en artículos sin gráfico.

**Revisión del 9/12 (artículos ART-008 en adelante):**
- Reconocimiento facial: el "5 % sabe cómo funciona" y el "70 % acepta uso en investigaciones criminales" no están en la fuente. Los saqué del texto, del gráfico, de la voz y del reel.
- Ilustradores y rastreadores: "3 de cada 4 quieren bloquear" era falso. La fuente dice más del 97 %.
- Repartidores: el 25–30 % es lo que estiman 14 repartidores sobre su *tiempo activo en la app*, no un dato del "turno".
- Patrones oscuros: decía "presentado en COMPASS / ICWSM", y en el paper no figura ningún congreso.
- SustAIn: "19 criterios y 67 indicadores" no aparece en la fuente. Saqué las cifras.
- Empatía artificial: es un paper conceptual que plantea el RLHF como causa *posible*, no "muy concreta".
- IA en el sector público: el autor principal es Elliot Jones et al., no "Davies & Jones".
- En un guion de voz de Vale decía "mate". Vale no toma mate: en su voz siempre va café.

## Reglas

1. **Revisión final de veracidad antes de pasar a `published`.** Releé cada cifra, nombre, país, fecha, cantidad de participantes y ejemplo contra la fuente original (abstract + texto completo). No contra tu memoria ni contra resúmenes de terceros.
2. **Los identificadores tienen que existir.** Abrí el DOI o el arXiv antes de citarlo. Si un informe no tiene DOI, usá `watchdog:` y el enlace oficial. Nunca inventes uno para pasar el validador.
3. **Alcance exacto de cada dato.** Si el dato es de un país ("en EE. UU.", "en el Reino Unido") o de un subgrupo ("entre docentes de escuelas que sí tienen política"), decilo. No lo generalices a "global" ni a "la gente".
4. **Cifras exactas de la fuente.** No redondees a fracciones ("3 de cada 4") ni conviertas "estimación de participantes" en un dato medido.
5. **Separá la fuente de la opinión.** Lo que dice el estudio va como del estudio. Los consejos de ProfeVale van como consejos propios.
6. **Tipo de estudio.** Si es un paper de postura o conceptual, no lo presentes como hallazgo empírico ("los datos muestran").
7. **Congresos, autores y fechas** tal como figuran en la página de la fuente.
8. **El mismo dato en todos lados.** Corregí también el gráfico (`ariaLabel`, `tableRows`, `data`), el guion de voz, el reel y el `summary`.
9. **Etiquetas honestas.** "Con gráfico interactivo" solo para `chartjs` o `bar-comparison`. El build ya lo maneja: no lo pises.
10. **Imágenes:** realistas, sin plastilina, sin personas reales reconocibles. Si no hace falta una persona, objetos o escenas. Leyenda "Imagen generada con IA".
11. **Voz de Vale:** en lo que dice ella, café, nunca mate.
