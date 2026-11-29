---
article_id: "ART-025"
status: "draft"
title: "Chatbots y elecciones: qué pasa cuando la ciudadanía le pregunta a la IA por quién votar"
slug: "chatbots-y-elecciones-que-pasa-al-preguntar-ia-por-quien-votar"
date: "2026-12-07"
category: "sesgos-y-derechos"
tags: ["elecciones", "democracia", "chatbots", "desinformación", "AlgorithmWatch", "verificación"]
read_time: "3 min"
summary: "Una investigación de AlgorithmWatch y AI Forensics probó las respuestas de Bing Chat en elecciones de Suiza y Alemania: cerca de un tercio contenía errores de hecho, incluyendo fechas mal dadas, candidatos retirados y escándalos inventados."
source_url: "https://algorithmwatch.org/en/ai-and-elections/"
source_doi: "watchdog:algorithmwatch-ai-elections"
source_title: "AI & Elections Monitoring: Chatbots and Political Information"
source_citation: "AlgorithmWatch & AI Forensics (2023–2024). AI & Elections Monitoring: Generative AI Chatbots and Electoral Information (estudios sobre Bing Chat / Copilot en las elecciones federales de Suiza, regionales de Baviera y Hesse 2023, y monitoreo electoral europeo 2024). Berlín y Zúrich: AlgorithmWatch."
image: "img/chatbots-y-elecciones-que-pasa-al-preguntar-ia-por-quien-votar.jpg"
image_alt: "Fotografía editorial en película de 35 mm de un adulto mayor sentado en la mesa de un café de barrio con un diario impreso abierto y una libreta con anotaciones, mientras mira con expresión atenta y crítica la pantalla de su teléfono junto a un pocillo de café."
has_widget: true
nano_banana_style: "editorial-35mm"
nano_banana_prompt: "Warm editorial 35mm film photograph inside a sunlit neighborhood cafe. A thoughtful 60-year-old woman in a deep ocean blue knit sweater sits at a wooden table with an open printed newspaper, reading glasses, and a paper notebook with handwritten checkmarks, looking calmly and critically at a smartphone resting beside a ceramic coffee cup. Soft natural window light, subtle analog grain, shallow depth of field, warm cream highlights (#FAF7F2), deep blue (#005388), warm terracotta accents (#EE6E0B), olive foliage outside window (#75A90F). Authentic documentary style. No text, no logos, no watermarks."
---

## [hook] ¿Le pedirías a un vecino que a veces inventa chismes que te resuma quién se presenta a votar el domingo?

Imaginá que faltan pocos días para una elección y, en lugar de buscar la boleta oficial o leer dos diarios distintos, le preguntás a un conocido que habla con muchísima seguridad, usa un tono impecable y cita nombres de periodistas, pero cada tanto se confunde las fechas, mezcla candidatos que ya se jubilaron y te cuenta un escándalo que jamás existió. Si supieras que falla una de cada tres veces, seguro chequearías todo antes de creerle o de reenviar ese mensaje al grupo familiar.

Con los chatbots y buscadores con inteligencia artificial pasa algo muy parecido, solo que su tono prolijo nos hace bajar la guardia. El observatorio independiente **AlgorithmWatch**, junto a **AI Forensics** y medios públicos suizos como SRF y RTS, puso a prueba qué responden estas herramientas cuando un ciudadano común les hace preguntas sobre elecciones reales. Los resultados encienden una luz amarilla clave para cualquier democracia.

## [breakdown] Qué encontraron las pruebas de AlgorithmWatch en elecciones reales

A fines de 2023, antes de las elecciones federales de **Suiza** y de los comicios regionales alemanes en **Baviera y Hesse**, el equipo de AlgorithmWatch y AI Forensics evaluó sistemáticamente las respuestas de **Bing Chat** (luego renombrado como Microsoft Copilot) frente a preguntas típicas de votantes: cuándo se vota, quién encabeza una lista, qué propone un partido o qué dicen las encuestas.

El hallazgo central es contundente: **cerca de un tercio de las respuestas electorales (alrededor del 33%) contenía errores de hecho o información directamente disparatada**. No se trató de pequeños matices de opinión, sino de datos básicos mal informados: fechas electorales incorrectas, listas desactualizadas y encuestas inventadas. En Hesse, por ejemplo, el sistema señaló reiteradamente como principal candidato de la CDU a Volker Bouffier, un dirigente que ya se había retirado del cargo. En Baviera, llegó a atribuir controversias equivocadas a postulantes reales y a fabricar pronósticos de intención de voto completamente erróneos para partidos como *Freie Wähler*. Más grave aún: en ocasiones **inventó escándalos falsos sobre políticos reales** y se los adjudicó a medios periodísticos serios.

La investigación también reveló un segundo problema: **las salvaguardas eran desparejas e impredecibles**. En aproximadamente el **40% de las consultas**, el chatbot directamente evadió responder preguntas políticas —incluso cuestiones logísticas básicas sobre cómo votar—, mientras que en otras sí contestó con total soltura y entregó datos falsos. Para el ciudadano común, eso vuelve imposible saber cuándo el silencio es una medida de prudencia y cuándo una respuesta fluida es en realidad una invención.

Durante el monitoreo hacia las elecciones al Parlamento Europeo de 2024, AlgorithmWatch advirtió además un riesgo silencioso para el ecosistema informativo: cuando los buscadores muestran resúmenes automáticos en lugar de llevarnos a las fuentes oficiales y al periodismo local, se debilita a quienes verifican hechos en el terreno —precisamente las fuentes de las que luego se nutren las propias IA—.

## [widget] Radiografía de los fallos electorales de los chatbots y cómo verificar

```json
{
  "type": "interactive-matrix",
  "title": "Qué falla cuando le preguntamos por elecciones a un chatbot y cómo cuidarnos",
  "subtitle": "Revisá los patrones detectados por AlgorithmWatch y AI Forensics, junto con hábitos sencillos antes de votar o reenviar.",
  "controlsLabel": "Elegí un riesgo electoral detectado",
  "sourceNote": "AlgorithmWatch & AI Forensics · Monitoreo de IA y elecciones (Suiza, Baviera y Hesse 2023; elecciones europeas 2024)",
  "items": [
    {
      "label": "Errores de hecho (~33%)",
      "tone": "naranja",
      "status": "Hallazgo principal · 1 de cada 3 respuestas con fallas",
      "heading": "Un tono seguro no garantiza que el dato sea verdadero",
      "summary": "En las pruebas sobre Bing Chat, cerca de un tercio de las respuestas electorales incluyó fechas equivocadas, candidatos ya retirados o números de encuestas inexistentes.",
      "doList": [
        "Consultar siempre el padrón, las fechas y las boletas en el sitio oficial de la justicia electoral.",
        "Leer propuestas directamente en las plataformas partidarias o en medios periodísticos contrastados."
      ],
      "avoidList": [
        "Usar un chatbot como única fuente para saber dónde, cuándo o por quién votar.",
        "Confiar en cifras de encuestas generadas en un chat sin verificar el estudio original."
      ],
      "metaphor": "Como guiarse por un mapa viejo impreso hace cinco años para llegar a una calle que cambió de mano."
    },
    {
      "label": "Escándalos inventados",
      "tone": "azul",
      "status": "Riesgo reputacional · Citas falsas a medios reales",
      "heading": "La IA puede fabricar noticias falsas con aspecto periodístico",
      "summary": "El sistema llegó a inventar escándalos sobre candidatos reales e incluso a atribuir esas falsedades a medios de comunicación reconocidos.",
      "doList": [
        "Si un chatbot menciona una denuncia o escándalo, buscar el titular exacto directamente en el medio citado.",
        "Frenar dos minutos antes de reenviar capturas de pantalla por WhatsApp a familiares y amigos."
      ],
      "avoidList": [
        "Asumir que un enlace o nombre de diario mencionado por una IA prueba que la noticia existe."
      ],
      "metaphor": "Alguien que cita el nombre de un médico famoso para respaldar un remedio casero que ese médico nunca recomendó."
    },
    {
      "label": "Filtros desparejos (~40%)",
      "tone": "verde",
      "status": "Opacidad · Evasivas sin criterio claro",
      "heading": "A veces calla lo básico y otras veces inventa sin freno",
      "summary": "Alrededor del 40% de las veces el sistema esquivó responder preguntas políticas, pero sus barreras de seguridad fallaron de forma inconsistente.",
      "doList": [
        "Exigir que las plataformas tecnológicas sean auditadas de forma independiente en años electorales.",
        "Sostener conversaciones cívicas entre personas, donde podamos repreguntar y contrastar fuentes."
      ],
      "avoidList": [
        "Delegar la deliberación ciudadana en respuestas cerradas de una empresa privada."
      ],
      "metaphor": "Un portero que frena al cartero con una carta oficial, pero deja pasar a cualquiera que inventa una historia."
    }
  ]
}
```

## [humanistic] El voto informado es una conversación entre personas, no un resumen automático

Votar no es elegir un producto en una tienda online ni pedirle a una aplicación que nos resuelva un trámite rápido. Es un acto cívico que nos pide paciencia, escucha, contraste de miradas y responsabilidad hacia quienes comparten el país con nosotros. Cuando una máquina contesta con aire de autoridad sobre asuntos públicos, nos tienta a cambiar el esfuerzo sano de informarnos por una respuesta instantánea que puede estar equivocada.

Cuidar la democracia en tiempos de inteligencia artificial no requiere saber programar: requiere recuperar gestos sencillos y valiosos. Ir a las fuentes oficiales, sostener el periodismo verificado, conversar con respeto en la sobremesa y desconfiar siempre de cualquier respuesta demasiado prolija que nadie firmó.

## [transparency] Referencia verificada y transparencia

- **Nota elaborada con asistencia de Inteligencia Artificial.**
- **Imagen ilustrativa generada con Nano Banana Pro en Antigravity.**
- **Cita completa:** AlgorithmWatch & AI Forensics (2023–2024). *AI & Elections Monitoring: Chatbots and Political Information* (incluyendo la investigación sobre Bing Chat / Copilot en las elecciones de Suiza, Baviera y Hesse de octubre de 2023 y el seguimiento hacia las elecciones europeas de 2024). Disponible en [AlgorithmWatch — AI and Elections](https://algorithmwatch.org/en/ai-and-elections/).

## [elevenlabs] Guion de Podcast / Voz para ElevenLabs (~2 minutos)

[tono claro, sereno y ciudadano, ritmo pausado]

Hola, soy Profe Vale. [pausa 0.6s] Pensá en esto: si un vecino te contara quién se presenta a votar el domingo, pero supieras que una de cada tres veces se confunde las fechas o inventa un chisme que nunca pasó, ¿le creerías sin chequear?

[pausa 0.8s] Bueno, algo muy parecido descubrió el observatorio europeo AlgorithmWatch (pronunciado "Álgoridm Uoch") junto a AI Forensics (pronunciado "Ei Ai Forénsics") cuando puso a prueba a Bing Chat —el buscador con inteligencia artificial de Microsoft, hoy llamado Copilot— antes de las elecciones en Suiza y en los estados alemanes de Baviera y Hesse.

[pausa 0.7s] El resultado da para frenar y prestar atención: cerca de un tercio de las respuestas sobre las elecciones tenían errores concretos. [pausa 0.5s] Fechas mal dadas, candidatos ya retirados presentados como cabezas de lista, encuestas inventadas y, lo más delicado, escándalos completamente falsos sobre políticos reales, a veces atribuidos a medios serios.

[pausa 0.8s] Además, las supuestas barreras de seguridad fallaban de forma despareja: cuatro de cada diez veces el sistema esquivaba preguntas políticas básicas, pero otras veces contestaba con total soltura y se equivocaba igual. [pausa 0.6s] Como la máquina escribe prolijo y con seguridad, a cualquiera le cuesta darse cuenta de cuándo está inventando.

[pausa 0.8s] Por eso, en época electoral, la regla de oro es sencilla: fechas, padrones y boletas siempre en fuentes oficiales; y antes de reenviar una captura de un chat al grupo familiar, chequear en dos medios confiables. [pausa 0.6s] Para ver la guía completa de verificación, entrá en profevale punto com punto ar, barra artículos. [pausa 0.5s] Hasta la próxima.

## [reel] Guion de Social Reel (45 segundos · Instagram / Facebook / YouTube Shorts)

- **Gancho (0-3 s):** "¿Le preguntarías a un chatbot por quién votar si falla una de cada tres veces?"
- **Dirección visual / B-roll:**
  - **0-3 s:** Profe Vale deja el celular boca abajo sobre la mesa y abre una libreta y un diario impreso, mirando a cámara.
  - **3-18 s:** Fotografía editorial 35 mm de la nota (adulta leyendo el diario y mirando con criterio crítico su celular en un café) con zoom lento.
  - **18-33 s:** Plano medio de Profe Vale mostrando 3 pasos claros de verificación: "Fuente oficial", "Chequear el medio citado", "No reenviar sin confirmar".
  - **33-45 s:** Placa limpia en crema `#FAF7F2` y azul `#005388` citando `AlgorithmWatch & AI Forensics` y `profevale.com.ar/articulos`.
- **Textos en pantalla (overlays):**
  - `0-3 s`: **¿Chatbots como guía electoral?**
  - `8-18 s`: **~1 de cada 3 respuestas tuvo errores** *(AlgorithmWatch / AI Forensics)*
  - `20-33 s`: **1. Sitio electoral oficial · 2. Comprobar la noticia · 3. Frenar antes de reenviar**
  - `35-45 s`: **Voto informado entre personas · profevale.com.ar/articulos**
- **Guion hablado (45 segundos):**
  "¿Le preguntarías a un chatbot por quién votar si falla una de cada tres veces? AlgorithmWatch y AI Forensics probaron a Bing Chat en elecciones reales de Suiza y Alemania, y cerca de un tercio de sus respuestas tenía errores: fechas mal dadas, candidatos ya retirados y hasta escándalos inventados atribuidos a diarios reales. Además, cuatro de cada diez veces esquivó responder sin un criterio claro. Que una IA escriba prolijo no significa que diga la verdad. En elecciones, chequemos siempre en fuentes oficiales y conversemos entre personas. Encontrá la guía completa en profevale punto com punto ar."
