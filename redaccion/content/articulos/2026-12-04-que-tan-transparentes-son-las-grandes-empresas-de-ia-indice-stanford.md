---
article_id: "ART-018"
status: "draft"
title: "¿Qué tan transparentes son las grandes empresas de IA? La radiografía del índice de Stanford"
slug: "que-tan-transparentes-son-las-grandes-empresas-de-ia-indice-stanford"
date: "2026-12-04"
category: "sesgos-y-derechos"
tags: ["transparencia", "modelos fundacionales", "derechos de autor", "trabajo de datos", "Stanford HAI"]
read_time: "3 min"
summary: "El Foundation Model Transparency Index de Stanford, MIT y Princeton evaluó a 10 grandes desarrolladores de IA en 100 indicadores: el promedio fue apenas 37 sobre 100 y ninguna empresa informó con claridad sobre autores ni derechos de autor de sus datos."
source_url: "https://arxiv.org/abs/2310.12941"
source_doi: "arXiv:2310.12941"
source_title: "The Foundation Model Transparency Index"
source_citation: "Bommasani, R., Klyman, K., Longpre, S., Kapoor, S., Maslej, N., Xiong, B., Zhang, D., & Liang, P. (2023). The Foundation Model Transparency Index. Stanford Center for Research on Foundation Models (CRFM) / Stanford HAI, MIT & Princeton. arXiv:2310.12941."
image: "img/que-tan-transparentes-son-las-grandes-empresas-de-ia-indice-stanford.jpg"
image_alt: "Ilustración artesanal en plastilina de una plaza luminosa donde una ciudadana adulta sostiene una pequeña linterna cálida iluminando el interior translúcido de una gran maqueta arquitectónica de cristal esmerilado, revelando carpetas, manos trabajadoras y engranajes ordenados."
has_widget: true
nano_banana_style: "soft-claymation"
nano_banana_prompt: "Handcrafted soft claymation stop-motion diorama in a sunlit civic library room. An expressive middle-aged clay woman holds a warm brass pocket lantern shining gentle light onto a large frosted-glass architectural box resting on a wooden table, partially revealing neatly arranged books, tiny woven threads, and delicate gears inside while half the box remains foggy and opaque. Soft cinematic studio light, palette of warm paper cream (#FAF7F2), deep ocean blue (#005388), muted orange (#EE6E0B), and olive green (#75A90F). No text, no numbers, no logos, no watermarks."
---

## [hook] Ir a comer a un restaurante famoso y recibir un menú con más de la mitad de las páginas en blanco

Imaginá entrar a un restaurante muy concurrido donde toda la ciudad almuerza cada día. Antes de pedir, preguntás algo lógico: *¿de dónde vienen los ingredientes, quién los preparó en la cocina y qué pasa si alguien tiene una alergia?* El mozo sonríe, te entrega una carpeta elegante y, al abrirla, descubrís que seis de cada diez hojas están en blanco. Te dicen que la receta es espectacular, pero te piden que comas a ciegas.

Algo muy parecido ocurre hoy con los llamados **modelos fundacionales** —los grandes sistemas de inteligencia artificial que están detrás de los chatbots, buscadores y asistentes más usados del planeta. Un equipo de investigadores encabezado por la Universidad de Stanford decidió ponerles una lupa sistemática y medir, con números concretos, cuánto nos cuentan realmente las grandes empresas tecnológicas.

## [breakdown] Qué midió el Foundation Model Transparency Index de Stanford, en palabras simples

En el informe *The Foundation Model Transparency Index* (`arXiv:2310.12941`), publicado en octubre de 2023 por **Rishi Bommasani, Kevin Klyman, Shayne Longpre, Sayash Kapoor, Nestor Maslej, Betty Xiong, Daniel Zhang y Percy Liang** —investigadores de **Stanford CRFM / HAI**, el **MIT** y **Princeton**—, el equipo evaluó a **10 grandes desarrolladores de inteligencia artificial** analizando sus modelos insignia (como Llama 2 de Meta, GPT-4 de OpenAI, PaLM 2 de Google, Claude 2 de Anthropic y Titan Text de Amazon).

Para que la medición fuera justa y verificable, diseñaron **100 indicadores detallados** divididos en tres grandes tramos de la vida de un modelo:

- **Aguas arriba (32 indicadores):** los ingredientes con los que se construye la IA —origen de los datos, derechos de autor, **condiciones laborales y salarios de quienes etiquetan información**, cómputo y energía utilizados.
- **El modelo en sí:** su arquitectura, tamaño, capacidades reales y evaluaciones de riesgo.
- **Aguas abajo:** cómo se distribuye, qué reglas de uso aplica, en qué países impacta y cómo se protegen quienes interactúan con él.

Los resultados de aquella primera radiografía fueron elocuentes: el **promedio general de las 10 empresas fue apenas 37 puntos sobre 100**. Incluso el modelo mejor calificado, **Llama 2 de Meta**, alcanzó **54 sobre 100** (apenas por encima de la mitad), seguido por **GPT-4 de OpenAI** con **48**, **PaLM 2 de Google** con **40**, **Claude 2 de Anthropic** con **36** y **Amazon Titan Text** con **12 puntos**.

El punto más oscuro estuvo justamente en el origen de los ingredientes: los **32 indicadores aguas arriba** obtuvieron los peores puntajes de todo el índice. Tres compañías (Amazon, AI21 Labs e Inflection) sacaron **cero puntos** en ese bloque completo, y **las diez empresas evaluadas obtuvieron cero** en los indicadores sobre creadores de los datos, estado de derechos de autor y medidas frente al uso de obras protegidas.

Sin embargo, el estudio cierra con una noticia esperanzadora y práctica: **82 de los 100 indicadores fueron cumplidos al menos por alguna de las empresas**. Eso demuestra que la opacidad no es un límite técnico inevitable, sino una decisión comercial que puede y debe cambiar si la sociedad exige reglas claras.

## [widget] Radiografía de transparencia: puntajes del índice de Stanford

```json
{
  "type": "chartjs",
  "title": "Transparencia de los grandes modelos de IA según Stanford (sobre 100 indicadores)",
  "subtitle": "Puntajes verificados del Foundation Model Transparency Index inicial (Bommasani et al., 2023, arXiv:2310.12941).",
  "ariaLabel": "Gráfico de barras horizontales con los puntajes sobre 100 del Foundation Model Transparency Index 2023: Meta Llama 2 con 54, OpenAI GPT-4 con 48, Google PaLM 2 con 40, promedio de los 10 desarrolladores con 37, Anthropic Claude 2 con 36 y Amazon Titan Text con 12, frente a 82 indicadores alcanzados por al menos una empresa.",
  "caption": "El promedio de los 10 desarrolladores evaluados fue 37/100, aunque 82 de los 100 indicadores ya fueron cumplidos por al menos una empresa.",
  "sourceNote": "Bommasani et al. · Stanford CRFM / HAI, MIT & Princeton (arXiv:2310.12941)",
  "tableHeaders": ["Modelo / Referencia evaluada", "Puntaje (de 100)", "Lectura clave"],
  "tableRows": [
    { "label": "Indicadores cumplidos por al menos 1 empresa", "values": ["82 / 100", "Demuestra que mayor transparencia es viable"] },
    { "label": "Meta · Llama 2", "values": ["54 / 100", "Puntaje más alto del índice inicial"] },
    { "label": "OpenAI · GPT-4", "values": ["48 / 100", "Por debajo de la mitad de los indicadores"] },
    { "label": "Google · PaLM 2", "values": ["40 / 100", "Transparencia parcial"] },
    { "label": "Promedio de los 10 desarrolladores", "values": ["37 / 100", "Opacidad generalizada en la industria"] },
    { "label": "Anthropic · Claude 2", "values": ["36 / 100", "Cercano al promedio del sector"] },
    { "label": "Amazon · Amazon Titan Text", "values": ["12 / 100", "Cero puntos en los 32 indicadores de origen"] }
  ],
  "chart": {
    "type": "bar",
    "data": {
      "labels": [
        "Techo viable (al menos 1 empresa)",
        "Meta · Llama 2",
        "OpenAI · GPT-4",
        "Google · PaLM 2",
        "Promedio (10 desarrolladores)",
        "Anthropic · Claude 2",
        "Amazon · Titan Text"
      ],
      "datasets": [
        {
          "label": "Indicadores cumplidos (sobre 100)",
          "data": [82, 54, 48, 40, 37, 36, 12],
          "backgroundColor": [
            "#75A90F",
            "#005388",
            "#23AEDD",
            "#23AEDD",
            "#4F5F6E",
            "#EE6E0B",
            "#B91C1C"
          ],
          "borderRadius": 8,
          "maxBarThickness": 40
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

## [humanistic] Sin luz en la cocina, no hay confianza democrática posible

La transparencia no es un capricho académico ni una traba para la innovación: es el cimiento de cualquier convivencia sana. Cuando una tecnología ingresa en nuestras escuelas, redacciones, consultorios y organismos públicos, la ciudadanía tiene derecho a saber de dónde salieron los textos e imágenes con que fue entrenada, si se respetó el trabajo de autores y etiquetadores, y qué riesgos fueron evaluados.

El índice de Stanford nos regala una lección ciudadana muy alentadora: no estamos pidiendo imposibles. Si 82 de cada 100 prácticas de transparencia ya existen hoy en algún lugar de la industria, entonces exigir claridad no frena el futuro; al contrario, asegura que ese futuro se construya con reglas limpias y respeto por las personas.

## [transparency] Referencia verificada y transparencia

- **Nota elaborada con asistencia de Inteligencia Artificial.**
- **Imagen ilustrativa generada con Nano Banana Pro en Antigravity.**
- **Cita completa:** Bommasani, R., Klyman, K., Longpre, S., Kapoor, S., Maslej, N., Xiong, B., Zhang, D., & Liang, P. (2023). *The Foundation Model Transparency Index*. Stanford Center for Research on Foundation Models (CRFM) / Stanford HAI, MIT & Princeton. Disponible en [arXiv — arXiv:2310.12941](https://arxiv.org/abs/2310.12941).

## [elevenlabs] Guion de Podcast / Voz para ElevenLabs (~2 minutos)

[tono claro, sereno y comprometido, ritmo pausado]

Hola, soy Profe Vale. [pausa 0.6s] Imaginá ir a comer a un restaurante donde almuerza toda la ciudad y pedir la lista de ingredientes y cuidados para alergias… y que te entreguen una carta con seis de cada diez hojas en blanco. [pausa 0.7s] Algo muy parecido pasa hoy con los grandes modelos de inteligencia artificial.

[pausa 0.8s] Para medirlo sin conjeturas, un equipo de investigadores de la Universidad de Stanford, el MIT (pronunciado "Eme-I-Te") y Princeton —encabezado por Rishi Bommasani y Percy Liang— creó el *Foundation Model Transparency Index* (pronunciado "Faundéishon Módel Transpárensi Índex"). [pausa 0.7s] Evaluaron a diez grandes desarrolladores de inteligencia artificial a través de cien indicadores concretos: desde cómo obtienen sus datos, cómo pagan a quienes etiquetan información y qué hacen con los derechos de autor, hasta cómo miden riesgos y qué impacto tienen en los usuarios.

[pausa 0.8s] Los números hablaron por sí solos. [pausa 0.5s] El promedio general fue apenas treinta y siete sobre cien. [pausa 0.6s] Meta con Llama 2 lideró con cincuenta y cuatro puntos, OpenAI con GPT-4 obtuvo cuarenta y ocho, Google con PaLM 2 alcanzó cuarenta, Anthropic con Claude 2 sumó treinta y seis y Amazon Titan Text quedó en doce. [pausa 0.7s] Pero lo más llamativo estuvo en el origen de los datos: ninguna de las diez empresas logró un solo punto en transparencia sobre autores y derechos de autor de los materiales usados para entrenar.

[pausa 0.8s] Y aquí viene el dato esperanzador: ochenta y dos de los cien indicadores ya fueron cumplidos por al menos una compañía. [pausa 0.6s] Eso prueba que ser transparentes es totalmente posible si la sociedad lo exige. [pausa 0.6s] Si querés ver el gráfico interactivo y la tabla completa, te espero en profevale punto com punto ar, barra artículos. [pausa 0.5s] Hasta la próxima.

## [reel] Guion de Social Reel (45 segundos · Instagram / Facebook / YouTube Shorts)

- **Gancho (0–3 s):** "¿Qué nota se sacan en transparencia las grandes empresas de inteligencia artificial? Un índice de Stanford les puso puntaje."
- **Dirección visual / B-roll:**
  - **0–3 s:** Plano medio de Profe Vale abriendo una carpeta con hojas mayormente en blanco y mirando a cámara con gesto sereno y crítico.
  - **3–18 s:** Ilustración en plastilina de la mujer alumbrando con una pequeña linterna la maqueta de cristal esmerilado, seguida de las barras de puntaje del índice de Stanford.
  - **18–32 s:** Corte a Profe Vale destacando dos cifras claras: "Promedio: 37 sobre 100" y "Cero puntos en derechos de autor de los datos".
  - **32–45 s:** Placa limpia en crema `#FAF7F2` y azul `#005388` citando Stanford CRFM / HAI (`arXiv:2310.12941`) y `profevale.com.ar/articulos`.
- **Textos en pantalla (overlays):**
  - `0–3 s`: **¿Qué tan transparentes son las empresas de IA?**
  - `8–18 s`: **Promedio: 37 / 100 en el índice de Stanford** *(Bommasani et al.)*
  - `20–32 s`: **0 / 10 empresas detallan derechos de autor · 82 / 100 indicadores sí son posibles**
  - `35–45 s`: **Exigir transparencia es cuidar derechos · profevale.com.ar/articulos**
- **Guion hablado (45 segundos):**
  "¿Qué nota se sacan en transparencia las grandes empresas de inteligencia artificial? Investigadores de Stanford, el MIT y Princeton evaluaron a diez desarrolladores clave en cien indicadores concretos. El resultado fue contundente: el promedio general fue apenas treinta y siete sobre cien, con Llama 2 en cincuenta y cuatro, GPT-4 en cuarenta y ocho y PaLM 2 en cuarenta. Además, ninguna empresa obtuvo puntos al informar sobre autores y derechos de autor de sus datos. Lo bueno: ochenta y dos de esos cien indicadores ya son posibles hoy. Mirá el gráfico completo en profevale punto com punto ar."
