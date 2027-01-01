---
article_id: "ART-055"
status: "published"
publish_priority: "Atemporal"
publish_hour: "11:00"
title: "Cuando la censura entra al entrenamiento: por qué un chatbot responde distinto según el idioma en que le preguntás"
slug: "censura-entrenamiento-chatbots-idioma-respuesta"
date: "2027-01-01"
category: "sesgos-y-derechos"
tags: ["sesgos", "idiomas", "datos de entrenamiento", "libertad de prensa", "chatbots"]
read_time: "3 min"
summary: "Una investigación publicada en Nature en 2026 comprobó que los modelos de lenguaje cambian su postura sobre gobiernos según el idioma de la consulta: cuando hay fuerte control estatal de la prensa, esos textos inundan los datos de entrenamiento."
source_url: "https://www.nature.com/articles/s41586-026-10506-7"
source_doi: "10.1038/s41586-026-10506-7"
source_title: "State media control influences large language models"
source_citation: "Waight, H., Yang, E., Yuan, Y., Messing, S., Roberts, M. E., Stewart, B. M., & Tucker, J. A. (2026). State media control influences large language models. Nature, 655, 685–693. DOI: 10.1038/s41586-026-10506-7."
image: "img/censura-entrenamiento-chatbots-idioma-respuesta.jpg"
image_alt: "Fotografía editorial en película de 35 mm sobre el alféizar de cemento de una ventana de taller frente a un patio urbano al atardecer: una radio analógica portátil de onda corta con dial de frecuencias iluminado suavemente en ámbar y antena telescópica extendida, junto a un vaso de vidrio tallado con agua."
has_widget: true
nano_banana_style: "editorial-35mm"
nano_banana_prompt: "Editorial 35mm Kodak Portra 400 documentary still-life photograph on a weathered concrete workshop windowsill looking toward a quiet urban courtyard at dusk: a classic analog portable shortwave radio with a softly glowing amber frequency dial and extended telescopic metal antenna sits beside a simple fluted clear glass of water. Natural film grain, shallow depth of field, warm cream highlights and deep twilight blue shadows, no people, no digital screens, no readable text, no logos."
---

## [hook] Si le hacés la misma pregunta a un chatbot en español, en inglés o en otro idioma, ¿te da la misma respuesta?

Solemos imaginar a un chatbot como una enciclopedia neutral: le preguntamos algo en un idioma o en otro y esperamos que simplemente traduzca el mismo conocimiento. Sin embargo, los modelos de inteligencia artificial no «saben» por cuenta propia; aprenden imitando millones de páginas públicas que recogen de internet en cada lengua.

Para entender qué pasa cuando esas páginas no nacen en libertad, imaginá entrar a una biblioteca donde, en un idioma determinado, casi todos los libros sobre historia reciente fueron redactados por una misma oficina oficial. Una investigación publicada en **Nature en 2026** comprobó que algo muy parecido ocurre dentro de los grandes modelos de lenguaje actuales.

## [breakdown] Cómo el control sobre la prensa se filtra en los datos que entrenan a la IA

El estudio realizó auditorías comparativas entre países y analizó un gran conjunto abierto de textos multilingües llamado **CulturaX** (que reúne material de **167 idiomas** obtenido de rastreos abiertos de internet). Al comparar las respuestas de distintos modelos, emergieron tres datos elocuentes:

- **Tono distinto según el idioma:** cuando se consultaba a los modelos sobre gobiernos e instituciones en los idiomas locales de países con baja libertad de prensa, las respuestas adoptaban un tono marcadamente más favorable hacia el poder político que cuando la misma pregunta se formulaba en inglés o en idiomas de países con prensa libre.
- **Presencia masiva en el corpus de entrenamiento:** al estudiar en detalle el caso del idioma chino dentro de CulturaX, la investigación detectó más de **3,1 millones de documentos** coincidentes con medios coordinados por el Estado (**1,64 %** de todo ese subconjunto en chino). Ese volumen resultó **41 veces superior** al de los artículos de Wikipedia en chino presentes en el mismo archivo.
- **Concentración en temas sensibles y memorización:** cuando las consultas tocaban figuras políticas o asuntos institucionales delicados, la proporción de textos trazables a la retórica estatal escalaba desde el **3,28 % hasta el 23,98 %** —casi uno de cada cuatro documentos—. En las pruebas con modelos comerciales conocidos, las máquinas llegaron a reproducir frases características de esos medios entre el **3 % y el 10 %** de las veces.

Para despejar dudas sobre si el efecto venía de otra fuente, el equipo entrenó modelos abiertos con textos adicionales de medios estatales y confirmó el vínculo directo: cuanto más material coordinado entra en la dieta de lectura de la máquina, más favorable al régimen se vuelve su respuesta.

## [widget] Lo que encontró la auditoría en datos reales de entrenamiento

```json
{
  "type": "chartjs",
  "title": "Peso de los medios estatales en datos abiertos de entrenamiento",
  "subtitle": "Porcentajes observados en el análisis del corpus multilingüe CulturaX y pruebas de memorización (Nature, 2026).",
  "ariaLabel": "Gráfico de barras comparando el 1,64 % de documentos en chino coincidentes con medios estatales en CulturaX, el piso de 3,28 % y el techo de 23,98 % en temas políticos sensibles, y el límite superior de 10 % de reproducción textual en modelos comerciales.",
  "caption": "En temas políticamente sensibles, casi uno de cada cuatro documentos del subconjunto analizado coincidió con retórica estatal coordinada.",
  "sourceNote": "Estudio publicado en Nature (2026), DOI: 10.1038/s41586-026-10506-7 · Referencia al pie",
  "tableHeaders": ["Indicador medido en la investigación", "Valor observado", "Qué muestra"],
  "tableRows": [
    { "label": "Coincidencia general con medios estatales (CulturaX chino)", "values": ["1,64 %", "Más de 3,1 millones de documentos (41 veces más que Wikipedia en chino)"] },
    { "label": "Rango mínimo en temas políticos sensibles", "values": ["3,28 %", "Suba marcada respecto del promedio general"] },
    { "label": "Pico en temas políticos sensibles", "values": ["23,98 %", "Casi 1 de cada 4 textos proviene de líneas coordinadas"] },
    { "label": "Reproducción de frases en modelos comerciales", "values": ["3 % a 10 %", "Las expresiones quedan memorizadas al responder"] }
  ],
  "chart": {
    "type": "bar",
    "data": {
      "labels": [
        "Media en subconjunto chino (CulturaX)",
        "Mínimo en temas sensibles",
        "Máximo en temas sensibles",
        "Tope de frases repetidas en chatbots"
      ],
      "datasets": [
        {
          "label": "Porcentaje (%)",
          "data": [1.64, 3.28, 23.98, 10],
          "backgroundColor": [
            "#005388",
            "#75A90F",
            "#EE6E0B",
            "#13263A"
          ],
          "borderRadius": 8,
          "maxBarThickness": 44
        }
      ]
    },
    "options": {
      "indexAxis": "y",
      "responsive": true,
      "maintainAspectRatio": false,
      "plugins": {
        "legend": { "display": false }
      },
      "scales": {
        "x": {
          "beginAtZero": true,
          "max": 30,
          "ticks": { "color": "#13263A" },
          "grid": { "color": "#E5DFD5" }
        },
        "y": {
          "ticks": { "color": "#13263A" },
          "grid": { "display": false }
        }
      }
    }
  }
}
```

## [humanistic] La tecnología no borra el mundo que la rodea: lo amplifica

Muchas veces escuchamos decir que la inteligencia artificial va a darnos una visión «objetiva» de la realidad. Este hallazgo nos invita a mirar con más humildad: ningún algoritmo flota en el vacío. Si en un idioma circula abundante propaganda oficial y poca prensa independiente, la máquina absorbe ese desequilibrio y lo devuelve empaquetado como si fuera una respuesta neutral.

Para quienes enseñamos, investigamos o simplemente queremos informarnos con criterio, la lección es clara: **contrastar fuentes, mirar más de un idioma cuando hace falta y defender el periodismo libre** sigue siendo insustituible también en la era de los chatbots.

## [transparency] Referencia verificada y transparencia

- **Nota elaborada con asistencia de Inteligencia Artificial.**
- **Imagen ilustrativa generada con Nano Banana Pro en Antigravity.**
- **Cita completa:** Waight, H., Yang, E., Yuan, Y., Messing, S., Roberts, M. E., Stewart, B. M., & Tucker, J. A. (2026). *State media control influences large language models*. Nature, 655, 685–693. Disponible en [Nature (DOI: 10.1038/s41586-026-10506-7)](https://www.nature.com/articles/s41586-026-10506-7).

## [elevenlabs] Guion de Podcast / Voz para ElevenLabs (~2 minutos)

[tono cálido, cercano y claro, ritmo pausado]

Hola, soy Profe Vale. [pausa 0.6s] ¿Alguna vez pensaste si un chatbot te responde igual sin importar el idioma en el que le preguntes? [pausa 0.5s] Solemos creer que la inteligencia artificial guarda un saber único y que solo traduce de un idioma a otro. Pero la realidad es distinta.

[pausa 0.7s] Una investigación publicada en la revista Nature en 2026 comprobó que cuando un país tiene fuerte control estatal sobre los medios de comunicación, esa censura y esa línea oficial terminan colándose en los datos con los que se entrenan los modelos de lenguaje. [pausa 0.5s] Es como entrar a una biblioteca donde, en un idioma específico, casi todos los libros de actualidad fueron editados por la misma oficina.

[pausa 0.7s] El estudio revisó un enorme archivo multilingüe de ciento sesenta y siete idiomas llamado CulturaX. [pausa 0.4s] En el caso analizado en idioma chino, más de tres coma un millones de documentos coincidieron con medios estatales coordinados: el uno coma sesenta y cuatro por ciento de ese conjunto, una presencia cuarenta y un veces mayor que la de Wikipedia en chino dentro del mismo archivo. [pausa 0.6s] Y cuando la consulta tocaba temas políticos sensibles, esa concentración trepaba desde el tres coma veintiocho hasta casi el veinticuatro por ciento. [pausa 0.5s] Incluso modelos comerciales conocidos reprodujeron frases distintivas de esos medios entre un tres y un diez por ciento de las veces.

[pausa 0.7s] ¿Qué nos deja esto para nuestra vida cotidiana? Que ninguna máquina es neutral por arte de magia. Contrastar fuentes y cuidar la prensa independiente sigue siendo clave. [pausa 0.6s] Tenés el gráfico interactivo completo en profevale punto com punto ar, barra artículos. Te espero allá.

## [reel] Guion de Social Reel (45 segundos · Instagram / Facebook / YouTube Shorts)

- **Gancho (0–3 s):** "¿Sabías que un chatbot puede cambiar su postura política según el idioma en que le preguntás?"
- **Dirección visual / B-roll:**
  - **0–3 s:** Profe Vale a cámara con gesto de intriga reflexiva.
  - **3–18 s:** Fotografía editorial 35 mm de una radio analógica de onda corta con dial ámbar sobre un alféizar al atardecer.
  - **18–34 s:** Placa limpia ProfeVale con cifras de Nature 2026: `41x más textos estatales que Wikipedia (chino)`, `hasta 23,98 % en temas políticos sensibles` y `3 % a 10 % de frases memorizadas`.
  - **34–45 s:** Profe Vale cerrando a cámara sobre la importancia de contrastar fuentes.
- **Textos en pantalla (overlays):**
  - `0–3 s`: **¿Cambia el chat según el idioma?**
  - `7–17 s`: **La censura se filtra en el entrenamiento**
  - `18–33 s`: **Hasta 23,98 % de retórica estatal en temas sensibles**
  - `35–45 s`: **Gráfico completo en profevale.com.ar/articulos**
- **Guion hablado (45 segundos):**
  "Una investigación publicada en Nature en 2026 mostró algo sorprendente: cuando le preguntás a un chatbot sobre gobiernos o instituciones en el idioma de un país sin prensa libre, suele responder con un tono más favorable al poder que si preguntás en inglés. ¿Por qué? Porque aprende de lo que abunda en internet en ese idioma. Al analizar un gran corpus multilingüe, el estudio halló más de tres millones de documentos de medios estatales en chino —cuarenta y un veces más que Wikipedia en ese idioma— y hasta casi veinticuatro por ciento de concentración en temas políticos sensibles. La IA no es neutral por magia: refleja el aire que respira en sus datos. Mirá el gráfico interactivo en profevale punto com punto ar."
