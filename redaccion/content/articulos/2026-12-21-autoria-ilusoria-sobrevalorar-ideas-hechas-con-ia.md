---
article_id: "ART-048"
status: "published"
publish_priority: "Atemporal"
publish_hour: "14:00"
title: "«¿Lo pensé yo o lo escribió la máquina?» El doble engaño que hace sobrevalorar ideas generadas con IA"
slug: "autoria-ilusoria-sobrevalorar-ideas-hechas-con-ia"
date: "2026-12-21"
category: "infancias-y-educacion"
tags: ["autoría", "educación", "creatividad", "pensamiento crítico", "evaluación"]
read_time: "3 min"
summary: "Un experimento publicado en diciembre de 2026 midió qué pasa cuando creamos y evaluamos ideas con ayuda de chatbots: quienes las generan sienten menos autoría pero las califican mejor que los expertos, mientras los jurados no logran distinguir quién escribió qué."
source_url: "https://arxiv.org/abs/2612.04312"
source_doi: "arXiv:2612.04312"
source_title: "Counterfeit Agency and Counterfeit Assessment of Authorship on Both Sides of the Artifact in Frontline Encounters of the AI Kind"
source_citation: "Manhaes, M., Miller, C., & Schroeder, N. (2026). Counterfeit Agency and Counterfeit Assessment of Authorship on Both Sides of the Artifact in Frontline Encounters of the AI Kind. arXiv. Disponible en https://arxiv.org/abs/2612.04312."
image: "img/autoria-ilusoria-sobrevalorar-ideas-hechas-con-ia.jpg"
image_alt: "Fotografía editorial en película de 35 mm sobre una estantería de secado en un taller artesanal de cerámica con luz de patio: dos cuencos blancos idénticos hechos en molde de yeso descansan junto a un único cuenco de gres modelado a mano con marcas suaves de dedos en el barro."
has_widget: true
nano_banana_style: "editorial-35mm"
nano_banana_prompt: "Editorial 35mm Kodak Portra 400 documentary still-life photograph inside an artisan ceramic studio in soft afternoon courtyard daylight: on a cool slate drying rack sit two identical smooth white slip-cast ceramic bowls beside a single hand-thrown stoneware bowl showing subtle irregular finger ridges in raw warm clay. Natural analog film grain, shallow depth of field, warm cream plaster wall and muted terracotta and slate tones, no people, no screens, no readable text."
---

## [hook] Cuando le pedís a un chat que te ayude a armar un proyecto o una clase, ¿seguís sintiendo que la idea es tuya?

Imaginate que preparás una torta para una reunión familiar usando una mezcla industrial que ya viene lista: le agregás huevos, la metés al horno y sale pareja y prolija. Al momento de llevarla a la mesa, sabés que no amasaste desde cero… pero igual te sorprende lo bien que quedó y hasta la presentás con orgullo. Ahora pensá en quien prueba una porción sin haber estado en la cocina: ¿puede saber qué parte hiciste con tus manos y qué parte vino en el paquete?

Una investigación publicada en diciembre de 2026 puso bajo la lupa exactamente ese fenómeno —que llama **«agencia ilusoria»** y **«evaluación ilusoria»**— al observar qué ocurre de los dos lados de un trabajo hecho con inteligencia artificial: del lado de quien crea y del lado de quien evalúa.

## [breakdown] Un espejo doble: exceso de confianza de un lado y ceguera del otro

Para medirlo en la práctica, el estudio realizó un taller experimental de diseño con **23 participantes iniciales** (**14 que completaron todo el proceso**), cuyas propuestas fueron evaluadas luego a ciegas por **30 profesionales de diseño** (sumando **118 calificaciones sobre 24 conceptos**).

Lo que revelaron los números describe una escena muy familiar para cualquier docente o profesional:

- **Menos sensación de autoría, pero nota inflada:** al comparar el trabajo asistido por IA con un proyecto personal previo, los participantes reconocieron sentir **menos propiedad** sobre el resultado (**4,13 puntos frente a 5,35**). Sin embargo, calificaron sus propios conceptos bastante **por encima del puntaje que les dio el jurado experto** (**+0,72** puntos en general, y **+1,62** en originalidad).
- **Vocabulario prestado que vuelve todo parecido:** en promedio, el **59 %** del vocabulario de cada propuesta individual apareció *únicamente* en las respuestas del sistema de IA, frente a solo el **33 %** proveniente de las consignas escritas por la persona. Y cuando distintas personas trabajaban con la misma herramienta, sus ideas terminaban pareciéndose entre sí por usar las mismas palabras de la máquina, dejando de lado el contexto real de la consigna.
- **Un jurado que tampoco logra distinguir:** del lado de quienes corregían, en el **53,4 %** de las evaluaciones los profesionales creyeron que un texto generado por IA había sido escrito por un humano, o no pudieron decidirlo. Y cuando creían que un trabajo era humano, le ponían cerca de **un punto más** que cuando sospechaban uso de máquina.

Dicho en palabras simples: la inteligencia artificial puede empujar una idea en silencio mientras quien escribe siente que solo «la pulió un poco», y al mismo tiempo quien corrige no tiene brújula confiable para saber de dónde salió el texto.

## [widget] Lo que midió el experimento en números concretos

```json
{
  "type": "chartjs",
  "title": "Huella de la IA en las ideas y en la mirada de quienes evalúan",
  "subtitle": "Porcentajes observados en el experimento de creación conceptual y evaluación profesional a ciegas (diciembre 2026).",
  "ariaLabel": "Gráfico de barras comparando el 59 % de vocabulario presente solo en respuestas de la IA frente al 33 % aportado por las consignas de los participantes, junto al 53,4 % de evaluaciones donde el jurado experto no identificó textos generados por IA como tales.",
  "caption": "Más de la mitad del vocabulario provino solo de la herramienta y más de la mitad de las evaluaciones de textos con IA no detectaron su origen.",
  "sourceNote": "Experimento sobre autoría y evaluación asistida por IA (arXiv:2612.04312, diciembre 2026) · Referencia al pie",
  "tableHeaders": ["Indicador observado en el estudio", "Porcentaje", "Qué nos muestra"],
  "tableRows": [
    { "label": "Vocabulario presente solo en respuestas de la IA", "values": ["59 %", "La máquina orienta el lenguaje"] },
    { "label": "Vocabulario originado en las consignas del usuario", "values": ["33 %", "Menor aporte propio en palabras"] },
    { "label": "Evaluaciones de texto IA juzgadas humanas o sin certeza", "values": ["53,4 %", "El ojo experto tampoco distingue"] }
  ],
  "chart": {
    "type": "bar",
    "data": {
      "labels": [
        "Vocabulario solo de respuestas de la IA",
        "Vocabulario de consignas del participante",
        "Textos IA vistos como humanos o dudosos"
      ],
      "datasets": [
        {
          "label": "Porcentaje (%)",
          "data": [59, 33, 53.4],
          "backgroundColor": [
            "#005388",
            "#75A90F",
            "#EE6E0B"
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
          "max": 100,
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

## [humanistic] Cuidar el esfuerzo que nos hace aprender y ser honestos al evaluar

Cuando todo suena fluido y parecido, corremos el riesgo de confundir rapidez con pensamiento propio. El estudio deja una recomendación luminosa para docentes, estudiantes y profesionales: defender el **«esfuerzo productivo»** —ese momento incómodo de pensar, tachar y buscar palabras propias antes de pedir asistencia— y exigir **transparencia de origen** cuando un trabajo se presenta a evaluación.

La voz humana, con sus dudas y sus marcas personales, es como la huella de los dedos en el barro artesanal: puede parecer menos simétrica que un molde industrial, pero es la única que cuenta una historia verdadera.

## [transparency] Referencia verificada y transparencia

- **Nota elaborada con asistencia de Inteligencia Artificial.**
- **Imagen ilustrativa generada con Nano Banana Pro en Antigravity.**
- **Cita completa:** Manhaes, M., Miller, C., & Schroeder, N. (2026). *Counterfeit Agency and Counterfeit Assessment of Authorship on Both Sides of the Artifact in Frontline Encounters of the AI Kind*. arXiv. Disponible en [arXiv:2612.04312](https://arxiv.org/abs/2612.04312).

## [elevenlabs] Guion de Podcast / Voz para ElevenLabs (~2 minutos)

[tono cálido, cercano y claro, ritmo pausado]

Hola, soy Profe Vale. [pausa 0.6s] Hoy te propongo pensar en una sensación que seguramente viviste o viste en un aula: le pedís ayuda a un chatbot para armar un texto o una idea, te devuelve algo súper prolijo y sentís que quedó buenísimo. [pausa 0.5s] Pero cuando alguien lo lee desde afuera, ¿cuánto de eso fue realmente tuyo?

[pausa 0.7s] Un experimento publicado en diciembre de 2026 estudió las dos caras de esa situación. [pausa 0.5s] Invitaron a participantes a desarrollar propuestas con apoyo de inteligencia artificial y después hicieron que treinta profesionales de diseño las evaluaran sin saber quién las había escrito.

[pausa 0.7s] Los números mostraron un doble espejismo. [pausa 0.4s] Por un lado, quienes usaron la herramienta reconocieron sentir menos propiedad sobre su proyecto —cuatro coma trece puntos frente a cinco coma treinta y cinco de trabajos anteriores—, pero al mismo tiempo se calificaron bastante más alto que el jurado experto, sobre todo en originalidad. [pausa 0.6s] ¿Por qué? Porque en promedio el cincuenta y nueve por ciento del vocabulario de cada propuesta salió solo de las respuestas de la máquina, frente a un treinta y tres por ciento de las indicaciones escritas por la persona.

[pausa 0.7s] Y del lado del jurado pasó algo igual de llamativo: en el cincuenta y tres coma cuatro por ciento de las evaluaciones creyeron que un texto de máquina era humano o no pudieron decidirlo. [pausa 0.6s] La enseñanza para nuestras aulas y trabajos es sencilla: primero pensar y escribir con nuestras propias palabras —aunque cueste un poco más— y contar con honestidad cuándo usamos ayuda digital. [pausa 0.6s] Tenés el gráfico comparativo completo en profevale punto com punto ar, barra artículos. Te espero allá.

## [reel] Guion de Social Reel (45 segundos · Instagram / Facebook / YouTube Shorts)

- **Gancho (0–3 s):** "¿Sentís que una idea hecha con chatbot es genial… pero te cuesta decir qué parte es tuya?"
- **Dirección visual / B-roll:**
  - **0–3 s:** Profe Vale a cámara con gesto reflexivo.
  - **3–18 s:** Fotografía editorial 35 mm de dos cuencos de molde idénticos junto a un cuenco artesanal hecho a mano con marcas de dedos.
  - **18–34 s:** Placa limpia ProfeVale con cifras del experimento: `59 % vocabulario solo de IA` vs. `33 % del usuario` y `53,4 % textos de IA no detectados por jurados`.
  - **34–45 s:** Profe Vale cerrando a cámara sobre el valor del esfuerzo propio.
- **Textos en pantalla (overlays):**
  - `0–3 s`: **¿Lo pensé yo o lo escribió la IA?**
  - `7–17 s`: **59 % del vocabulario vino solo del chat**
  - `18–33 s`: **53,4 % confundió al jurado experto**
  - `35–45 s`: **Pensar primero, asistir después · profevale.com.ar/articulos**
- **Guion hablado (45 segundos):**
  "Un experimento publicado en diciembre de 2026 midió qué pasa cuando creamos y evaluamos ideas con inteligencia artificial. Quienes usaron un chat sintieron menos autoría sobre su trabajo, pero aun así lo calificaron más alto que treinta expertos independientes. Al revisar los textos, el cincuenta y nueve por ciento del vocabulario provenía solo de las respuestas de la máquina, frente al treinta y tres por ciento de las consignas humanas. Y del otro lado, en el cincuenta y tres coma cuatro por ciento de las calificaciones los jurados creyeron que el texto automático era humano o dudaron. Defender el esfuerzo de pensar primero sigue siendo clave. Mirá el gráfico completo en profevale punto com punto ar."
