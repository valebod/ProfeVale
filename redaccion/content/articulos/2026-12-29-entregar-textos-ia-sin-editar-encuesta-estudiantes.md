---
article_id: "ART-050"
status: "published"
publish_priority: "Atemporal"
publish_hour: "14:00"
title: "Entregar textos de IA sin editar: qué revela una encuesta a 535 estudiantes universitarios"
slug: "entregar-textos-ia-sin-editar-encuesta-estudiantes"
date: "2026-12-29"
category: "infancias-y-educacion"
tags: ["educación", "docentes", "estudiantes", "evaluación", "pensamiento crítico"]
read_time: "3 min"
summary: "Una encuesta realizada a 535 estudiantes universitarios que usaron IA para aprender idiomas comprobó que el 36,3 % entregó respuestas generadas por la máquina sin editar ni una palabra. Falta de tiempo, consignas poco claras y excesiva confianza explican el fenómeno."
source_url: "https://arxiv.org/abs/2612.27893"
source_doi: "arXiv:2612.27893"
source_title: "Attitudinal and Behavioral Correlates of Verbatim AI-Output Submission: A Survey of 535 Japanese University Students"
source_citation: "Kimura, S., & Ishikawa, S. (2026). Attitudinal and Behavioral Correlates of Verbatim AI-Output Submission: A Survey of 535 Japanese University Students. arXiv:2612.27893."
image: "img/entregar-textos-ia-sin-editar-encuesta-estudiantes.jpg"
image_alt: "Fotografía editorial en película de 35 mm sobre un mostrador de mármol gris en una oficina postal tranquila con luz natural de mañana: una pila prolija de sobres color crema sin escribir junto a un sello de goma con mango de madera, una almohadilla de tinta azul oscuro y una balanza postal de latón."
has_widget: true
nano_banana_style: "editorial-35mm"
nano_banana_prompt: "Editorial 35mm Kodak Portra 400 documentary still-life photograph inside a quiet neighborhood post office counter bathed in soft morning window light: on a smooth pale grey marble counter sit a neat stack of blank unlined cream envelopes, a classic wooden-handled rubber stamp resting beside an open navy-blue ink pad, and a small brass postal scale. Natural analog film grain, shallow depth of field, warm cream (#FAF7F2) and deep ocean blue (#005388) tones, no people, no screens, no readable text, no logos."
---

## [hook] Cuando un estudiante copia y pega la respuesta de la IA sin cambiarle una coma, ¿es solo «pereza» o es una señal sobre cómo estamos enseñando?

Cualquier docente reconoce enseguida esa sensación: leer un trabajo práctico correcto en superficie, prolijo, sin errores de ortografía, pero con un tono frío y uniforme que no se parece en nada a la voz del alumno en clase. Es como recibir cartas escritas con un mismo sello de goma en lugar de puño y letra.

En diciembre de 2026 se difundió una encuesta anónima realizada en agosto de 2025 a **535 estudiantes universitarios en Japón** que utilizaban inteligencia artificial generativa para estudiar idiomas extranjeros. El dato principal invita a mirar el aula sin prejuicios ni ingenuidad: **el 36,3 % admitió haber entregado alguna tarea copiando al pie de la letra la respuesta de la máquina, sin editarla**.

## [breakdown] Por qué ocurre el «copiar y pegar» y qué descubrieron al cruzar las respuestas

Ese **36,3 %** superó las cifras registradas en relevamientos previos sobre cursados generales en el Reino Unido, Estados Unidos, Italia y Japón —que oscilaban entre el **0,3 % y el 25,8 %**—, aunque las diferencias en cómo se formularon las preguntas y en las muestras impiden compararlos de manera directa. Más allá del porcentaje, lo más valioso para cualquier docente o familia aparece al mirar **qué explica esa conducta**.

Al analizar 296 respuestas completas, surgieron tres factores asociados de manera independiente con una mayor probabilidad de entregar textos sin editar:

- **Mayor confianza en las respuestas de la IA:** quienes creen que el asistente acierta casi siempre sienten menos necesidad de revisar o reescribir.
- **Comparar salidas entre distintas herramientas:** un hallazgo llamativo es que quienes consultan varios chatbots para comparar respuestas también tienden a confiar más en la IA y a usarla más horas por semana; es decir, comparar opciones no siempre equivale a evaluar con ojo crítico.
- **Ansiedad cuando la IA no está disponible:** a mayor dependencia emocional o práctica frente a la herramienta, mayor tendencia a entregar su texto tal como sale.

Y cuando se les preguntó directamente por qué lo hacían, los estudiantes señalaron motivos bien terrenales: **falta de tiempo**, **ausencia de una prohibición explícita** en la materia y sentir que la tarea era **demasiado difícil para resolverla solos**.

## [widget] Lo que muestran los números frente a relevamientos previos

```json
{
  "type": "chartjs",
  "title": "Entregas literales de texto generado por IA en estudiantes",
  "subtitle": "Porcentaje hallado en aprendizaje de idiomas (n = 535) frente al rango informado en encuestas previas de cursado general (sujeto a diferencias de muestra y cuestionario).",
  "ariaLabel": "Gráfico de barras comparando el 36,3 % de entrega literal de textos de IA en la encuesta sobre idiomas (535 estudiantes) frente al rango de 0,3 % a 25,8 % observado en estudios previos sobre materias generales.",
  "caption": "Más de un tercio de los estudiantes encuestados en idiomas entregó respuestas de IA sin editar; en encuestas previas de cursado general los valores iban de 0,3 % a 25,8 %.",
  "sourceNote": "Encuesta en 535 estudiantes universitarios en Japón (agosto 2025, publicada en diciembre 2026) · Referencia al pie",
  "tableHeaders": ["Referencia", "Porcentaje observado", "Contexto del dato"],
  "tableRows": [
    { "label": "Encuesta en aprendizaje de idiomas (n = 535)", "values": ["36,3 %", "Entregaron texto de IA sin editar"] },
    { "label": "Tope en estudios previos (cursado general)", "values": ["25,8 %", "Máximo del rango en Reino Unido, EE. UU., Italia y Japón"] },
    { "label": "Piso en estudios previos (cursado general)", "values": ["0,3 %", "Mínimo del rango previo (varían muestra y preguntas)"] }
  ],
  "chart": {
    "type": "bar",
    "data": {
      "labels": [
        "Idiomas (encuesta dic. 2026)",
        "Tope previo (cursado general)",
        "Piso previo (cursado general)"
      ],
      "datasets": [
        {
          "label": "Porcentaje (%)",
          "data": [36.3, 25.8, 0.3],
          "backgroundColor": [
            "#005388",
            "#EE6E0B",
            "#75A90F"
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
          "max": 50,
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

## [humanistic] De perseguir el «copiar y pegar» a acompañar el proceso

Si un chico o una joven entrega un texto hecho por la máquina porque no entendió la consigna, no le alcanzó el tiempo o nadie le explicó qué estaba permitido, el problema no se resuelve con sermones ni con detectores automáticos poco confiables.

La salida pedagógica es mucho más humana y efectiva: **aclarar desde el primer día qué usos están permitidos y cuáles no**, dividir las tareas complejas en pasos intermedios revisados en clase y valorar los borradores, las dudas y la defensa oral del propio trabajo. Aprender a pensar lleva tiempo y tropiezos, y ninguna máquina puede hacer ese músculo por nosotros.

## [transparency] Referencia verificada y transparencia

- **Nota elaborada con asistencia de Inteligencia Artificial.**
- **Imagen ilustrativa generada con Nano Banana Pro en Antigravity.**
- **Cita completa:** Kimura, S., & Ishikawa, S. (2026). *Attitudinal and Behavioral Correlates of Verbatim AI-Output Submission: A Survey of 535 Japanese University Students*. arXiv. Disponible en [arXiv:2612.27893](https://arxiv.org/abs/2612.27893).

## [elevenlabs] Guion de Podcast / Voz para ElevenLabs (~2 minutos)

[tono cálido, cercano y claro, ritmo pausado]

Hola, soy Profe Vale. [pausa 0.6s] Hoy quiero hablarles de algo que preocupa muchísimo en escuelas y universidades: qué pasa cuando un estudiante le pide una tarea a la inteligencia artificial y la entrega sin cambiarle ni una coma.

[pausa 0.7s] En diciembre de 2026 se publicó una encuesta anónima realizada a quinientos treinta y cinco estudiantes universitarios en Japón que usaban inteligencia artificial para aprender idiomas extranjeros. [pausa 0.5s] El dato principal llama la atención: el treinta y seis coma tres por ciento contó que había entregado respuestas generadas por la máquina tal cual salieron, sin editarlas.

[pausa 0.7s] Pero lo más interesante para docentes y familias no es solo el porcentaje, sino el porqué. [pausa 0.4s] Al estudiar casi trescientos casos completos, vieron tres señales claras: mayor probabilidad de entregar sin editar entre quienes confían demasiado en la máquina, entre quienes sienten ansiedad cuando no tienen la herramienta disponible y —ojo con este detalle— entre quienes comparan respuestas de distintos chats, algo que a veces refleja más uso frecuente que lectura crítica. [pausa 0.6s] Además, los propios estudiantes señalaron tres causas cotidianas: falta de tiempo, reglas poco claras sobre qué estaba prohibido y consignas demasiado difíciles para hacer solos.

[pausa 0.7s] ¿Qué nos enseña esto para el aula? Que antes de buscar culpables, conviene poner reglas transparentes desde el inicio, acompañar paso a paso las tareas difíciles y evaluar el proceso real en clase. [pausa 0.6s] Tenés la nota completa y el gráfico interactivo en profevale punto com punto ar, barra artículos. Te espero allá.

## [reel] Guion de Social Reel (45 segundos · Instagram / Facebook / YouTube Shorts)

- **Gancho (0–3 s):** "¿Por qué tantos estudiantes entregan textos de IA sin editar ni una coma? Una encuesta revela tres causas reales."
- **Dirección visual / B-roll:**
  - **0–3 s:** Profe Vale a cámara con tono cercano y docente.
  - **3–18 s:** Fotografía editorial 35 mm del mostrador postal con sobres en blanco y sello de goma de madera.
  - **18–34 s:** Placa limpia en colores ProfeVale con los datos: `36,3 %` entregó respuestas sin editar (535 encuestados) · `Falta de tiempo` · `Reglas poco claras` · `Dificultad de la tarea`.
  - **34–45 s:** Profe Vale cerrando a cámara con clave pedagógica.
- **Textos en pantalla (overlays):**
  - `0–3 s`: **Copiar y pegar de la IA en el aula**
  - `7–17 s`: **36,3 % entregó sin editar (encuesta a 535 estudiantes)**
  - `18–33 s`: **Tiempo · Reglas claras · Evaluar el proceso**
  - `35–45 s`: **profevale.com.ar/articulos**
- **Guion hablado (45 segundos):**
  "Una encuesta a quinientos treinta y cinco estudiantes universitarios que usaban inteligencia artificial para aprender idiomas reveló que el treinta y seis coma tres por ciento entregó tareas generadas por la máquina sin editar ni una palabra. ¿Por qué pasó? No solo por comodidad: señalaron falta de tiempo, reglas poco claras sobre qué estaba permitido y consignas difíciles de encarar solos, además de exceso de confianza en el chat. La solución no es perseguir alumnos a ciegas, sino acordar reglas explícitas y acompañar el proceso paso a paso. Leé la nota completa en profevale punto com punto ar."
