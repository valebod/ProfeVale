---
article_id: "ART-014"
status: "draft"
title: "Loros estocásticos: por qué un texto impecable de la IA no significa que la máquina 'entienda'"
slug: "loros-estocasticos-por-que-la-ia-no-entiende-lo-que-escribe"
date: "2026-12-03"
category: "sesgos-y-derechos"
tags: ["modelos de lenguaje", "loros estocásticos", "sesgos", "ambiente", "ACM FAccT"]
read_time: "3 min"
summary: "El célebre estudio de Emily Bender, Timnit Gebru y colegas en ACM FAccT 2021 explica por qué los grandes modelos de lenguaje redactan con fluidez sin comprender el mundo, y qué costos ambientales y culturales esconde la carrera por modelos cada vez más grandes."
source_url: "https://dl.acm.org/doi/10.1145/3442188.3445922"
source_doi: "10.1145/3442188.3445922"
source_title: "On the Dangers of Stochastic Parrots: Can Language Models Be Too Big?"
source_citation: "Bender, E. M., Gebru, T., McMillan-Major, A., & Shmitchell, S. (2021). On the Dangers of Stochastic Parrots: Can Language Models Be Too Big? Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency (FAccT '21), 610–623. DOI: 10.1145/3442188.3445922."
image: "img/loros-estocasticos-por-que-la-ia-no-entiende-lo-que-escribe.jpg"
image_alt: "Ilustración artesanal en plastilina de una sala cálida con una radio antigua de madera y un loro colorido de plastilina leyendo con soltura un guion largo frente a un micrófono, mientras dos personas adultas conversan en una mesa con mates y libros abiertos en primer plano."
has_widget: true
nano_banana_style: "soft-claymation"
nano_banana_prompt: "Handcrafted soft claymation stop-motion diorama of a warm sunlit neighborhood living room. On a vintage wooden radio desk in the background, a charming sculpted clay parrot speaks fluently into a classic brass microphone reading from an endless paper scroll of patterned symbols; in the foreground, two expressive middle-aged adults sit at a wooden table with books and ceramic mugs, sharing a thoughtful, attentive human conversation. Warm cinematic studio lighting, palette of warm paper cream (#FAF7F2), deep ocean blue (#005388), muted orange (#EE6E0B), and olive green (#75A90F). No text, no letters, no watermarks."
---

## [hook] Un locutor que lee con voz impecable un idioma que no comprende

Imaginá a un locutor de radio con una voz cálida, pausada y perfecta. Lee en voz alta un texto largo en finlandés o en japonés sin trabarse ni una sola vez, respetando cada coma y cada entonación. Quien lo escucha desde la cocina piensa de inmediato: *“qué bien maneja este tema”*. Pero si al terminar la lectura le preguntás qué quiso decir el segundo párrafo, el locutor te mira con sinceridad y te confiesa que no habla ni una palabra de ese idioma: solo entrenó su oído para pronunciar secuencias de sonidos con enorme precisión.

Eso mismo nos ocurre casi todos los días cuando conversamos con un chatbot. Como sus respuestas suenan prolijas, seguras y bien redactadas, nuestro cerebro humano completa lo que falta y supone que del otro lado hay alguien que comprende, razona y verifica la verdad. Un estudio histórico de la conferencia **ACM FAccT** puso un nombre inolvidable a esa confusión: los **loros estocásticos**.

## [breakdown] Qué advirtió el paper de los “loros estocásticos”, en palabras simples

En 2021, la lingüista **Emily M. Bender**, la investigadora **Timnit Gebru**, **Angelina McMillan-Major** y **Shmargaret Shmitchell** presentaron en la conferencia académica **ACM FAccT** el trabajo *On the Dangers of Stochastic Parrots: Can Language Models Be Too Big?* (“Sobre los peligros de los loros estocásticos: ¿pueden los modelos de lenguaje ser demasiado grandes?”). Su pregunta central desafió la idea dominante de la industria tecnológica según la cual acumular más datos y más potencia de cálculo siempre produce sistemas mejores.

¿Por qué usaron la imagen del **loro estocástico**? Porque “estocástico” significa basado en probabilidades. Un gran modelo de lenguaje entrelaza fragmentos de texto según qué palabra suele aparecer después de otra en millones de páginas de internet, pero **no tiene experiencia del mundo real, ni intención comunicativa, ni comprensión del significado**. Cuando un lector humano lee una respuesta fluida, proyecta sentido sobre ese texto —una ilusión de entendimiento— y corre el riesgo de confiar ciegamente en afirmaciones falsas, inventadas o engañosas producidas a gran escala.

El estudio identifica además otros tres riesgos concretos que rara vez aparecen en las publicidades:

- **Costos ambientales y desigualdad:** entrenar modelos gigantescos exige enormes cantidades de electricidad y servidores. Las autoras advierten que las emisiones asociadas al cambio climático golpean primero a las comunidades más vulnerables, que casi nunca son quienes se benefician de estas herramientas ni quienes hablan los pocos idiomas dominantes en los que se entrenan.
- **Basura acumulada en los datos:** cuando se raspa internet a granel sin curaduría, el volumen impide revisar qué entra. Así quedan adentro discursos de odio, estereotipos de género o raza y datos personales, mientras las visiones de comunidades minoritarias quedan subrepresentadas o directamente borradas.
- **Idiomas y culturas congelados en el pasado:** como los sistemas repiten patrones ya publicados en la red, tienden a reproducir prejuicios históricos como si fueran verdades actuales y a concentrar el desarrollo de la tecnología en unas pocas empresas con presupuesto multimillonario.

Frente a la carrera del “cuanto más grande, mejor”, el trabajo propone un camino más sensato: **evaluar costos ambientales y sociales antes de entrenar**, invertir en **conjuntos de datos más pequeños, cuidados y documentados**, y diseñar tecnología pensando primero en las personas afectadas y no en batir récords de tamaño.

## [widget] Cómo leer a un “loro estocástico” sin caer en la ilusión de entendimiento

```json
{
  "type": "interactive-matrix",
  "title": "Tres alertas clave del estudio de Bender, Gebru y colegas (ACM FAccT 2021)",
  "subtitle": "Recorré cada dimensión para entender por qué la fluidez de un texto no equivale a comprensión ni a neutralidad.",
  "controlsLabel": "Seleccioná una alerta del estudio",
  "sourceNote": "Bender, Gebru, McMillan-Major & Shmitchell · ACM FAccT (2021)",
  "items": [
    {
      "label": "Ilusión de sentido",
      "tone": "azul",
      "status": "Riesgo comunicacional · Fluidez sin comprensión",
      "heading": "Escribir bien no significa saber si algo es cierto",
      "summary": "Un modelo probabilístico combina formas lingüísticas plausibles sin contacto con la realidad. El sentido lo construimos nosotros al leerlo.",
      "doList": [
        "Verificar siempre datos de salud, fechas, leyes o citas con fuentes confiables.",
        "Usar el chatbot como borrador o disparador de ideas, nunca como autoridad final."
      ],
      "avoidList": [
        "Atribuirle intención, criterio moral o conocimiento genuino porque redacta con tono seguro.",
        "Compartir textos generados automáticamente sin revisarlos línea por línea."
      ],
      "metaphor": "Un locutor que lee perfecto un guion en un idioma que no habla: la voz convence, pero no garantiza comprensión."
    },
    {
      "label": "Datos sin curaduría",
      "tone": "naranja",
      "status": "Riesgo cultural · Tamaño no es diversidad",
      "heading": "Raspar todo internet amplifica prejuicios existentes",
      "summary": "Cuando un archivo de entrenamiento es tan enorme que nadie puede revisarlo, arrastra sesgos históricos, odio y silencios culturales.",
      "doList": [
        "Preguntar con qué datos y en qué idiomas fue entrenada una herramienta educativa o laboral.",
        "Valorar proyectos que documentan sus fuentes y cuidan la diversidad lingüística."
      ],
      "avoidList": [
        "Suponer que un modelo entrenado con millones de páginas web representa a toda la humanidad por igual."
      ],
      "metaphor": "Cargar un camión entero de libros sin abrir ninguna tapa no te asegura tener una buena biblioteca."
    },
    {
      "label": "Huella y límites",
      "tone": "verde",
      "status": "Propuesta ética · Evaluar antes de escalar",
      "heading": "Más grande no siempre es mejor ni más justo",
      "summary": "Las autoras llaman a pesar el costo energético, climático y social antes de entrenar modelos cada vez más masivos.",
      "doList": [
        "Elegir herramientas proporcionales al problema real, en vez de automatizar todo por moda.",
        "Apoyar regulaciones y criterios públicos de transparencia ambiental y documental."
      ],
      "avoidList": [
        "Creer que el único progreso posible en IA consiste en multiplicar servidores y consumo eléctrico."
      ],
      "metaphor": "No hace falta encender un horno industrial para tostar dos rebanadas de pan en casa."
    }
  ]
}
```

## [humanistic] Hablar de verdad requiere mundo compartido, cuerpo y responsabilidad

En nuestra vida cotidiana, las palabras no son fichas estadísticas que se apilan unas detrás de otras. Cuando un abuelo cuenta una anécdota, cuando una maestra explica con paciencia un error o cuando dos amigos discuten con respeto, hay alguien que se hace cargo de lo que dice porque comparte una historia, un cuerpo y un mundo con el otro. La comunicación humana nace del encuentro y de la responsabilidad.

Recordar que una máquina es un **loro estocástico** no sirve para despreciar las herramientas digitales ni para darles la espalda, sino para devolverlas a su justo lugar. El lenguaje nos hace comunidad; por eso la claridad, la verdad y el cuidado por las voces menos escuchadas siguen siendo tareas irrenunciables de las personas.

## [transparency] Referencia verificada y transparencia

- **Nota elaborada con asistencia de Inteligencia Artificial.**
- **Imagen ilustrativa generada con Nano Banana Pro en Antigravity.**
- **Cita completa:** Bender, E. M., Gebru, T., McMillan-Major, A., & Shmitchell, S. (2021). *On the Dangers of Stochastic Parrots: Can Language Models Be Too Big?* En *Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency (FAccT '21)*, pp. 610–623. Disponible en [ACM Digital Library — DOI 10.1145/3442188.3445922](https://dl.acm.org/doi/10.1145/3442188.3445922).

## [elevenlabs] Guion de Podcast / Voz para ElevenLabs (~2 minutos)

[tono cálido, claro y reflexivo, ritmo pausado]

Hola, soy Profe Vale. [pausa 0.6s] Hoy quiero que charlemos sobre una idea que cambió la forma de mirar los chatbots en todo el mundo: la metáfora de los loros estocásticos.

[pausa 0.8s] Pensá en un locutor de radio con una voz impecable que lee un texto largo en un idioma que no habla. [pausa 0.5s] Pronuncia cada palabra con soltura y seguridad, pero si le preguntás qué significa lo que acaba de decir, no lo sabe. [pausa 0.7s] Algo muy parecido pasa con los grandes modelos de lenguaje.

[pausa 0.8s] En dos mil veintiuno, las investigadoras Emily Bender, Timnit Gebru, Angelina McMillan-Major y Shmargaret Shmitchell presentaron en la conferencia académica ACM FAccT (pronunciado "A-C-M Fact") un trabajo titulado *On the Dangers of Stochastic Parrots* (pronunciado "On de Déinyers of Stocástic Párrots"). [pausa 0.7s] Allí explicaron que estas máquinas combinan palabras según probabilidades tomadas de millones de textos, pero no entienden el mundo ni verifican si algo es verdadero. [pausa 0.6s] El sentido lo ponemos nosotros al leerlas.

[pausa 0.8s] Además, el estudio dejó tres alertas muy concretas: el enorme costo energético y ambiental de entrenar modelos cada vez más grandes, la acumulación de prejuicios cuando se raspa internet sin curaduría, y el riesgo de confundir una redacción prolija con criterio real.

[pausa 0.7s] Por eso, la próxima vez que un programa te entregue un texto impecable, usalo como borrador o ayuda, pero nunca delegues tu mirada ni tu verificación. [pausa 0.6s] Las palabras humanas importan porque detrás hay alguien que se hace cargo. [pausa 0.6s] Si querés leer la nota completa y explorar la guía interactiva, te espero en profevale punto com punto ar, barra artículos. [pausa 0.5s] Hasta la próxima.

## [reel] Guion de Social Reel (45 segundos · Instagram / Facebook / YouTube Shorts)

- **Gancho (0–3 s):** "¿Sabías que una IA puede escribir perfecto sobre algo que no entiende en absoluto?"
- **Dirección visual / B-roll:**
  - **0–3 s:** Plano medio cercano de Profe Vale sosteniendo un micrófono clásico de mesa, gesto cómplice y sereno.
  - **3–18 s:** Ilustración en plastilina del loro frente a la radio antigua y las dos personas conversando en la mesa, con paneo lento.
  - **18–32 s:** Corte a Profe Vale señalando tres ideas clave con claridad: "Calcula probabilidades", "Arrastra sesgos de internet", "Consume mucha energía".
  - **32–45 s:** Placa limpia en crema `#FAF7F2` y azul `#005388` citando ACM FAccT 2021 y `profevale.com.ar/articulos`.
- **Textos en pantalla (overlays):**
  - `0–3 s`: **¿Por qué se habla de “loros estocásticos”?**
  - `8–18 s`: **Fluidez ≠ comprensión** *(Bender, Gebru et al. · ACM FAccT 2021)*
  - `20–32 s`: **1. Probabilidad, no sentido · 2. Datos con sesgos · 3. Costo ambiental**
  - `35–45 s`: **El criterio sigue siendo humano · profevale.com.ar/articulos**
- **Guion hablado (45 segundos):**
  "¿Sabías que una IA puede escribir perfecto sobre algo que no entiende en absoluto? Es como un locutor que lee con voz impecable un idioma que no habla. En dos mil veintiuno, un estudio histórico de Emily Bender, Timnit Gebru y colegas en ACM FAccT llamó a estos sistemas loros estocásticos: combinan palabras por probabilidad, pero no conocen la realidad ni distinguen la verdad del error. Además, entrenar modelos gigantescos sin curar los datos multiplica sesgos y consumo energético. Usá la IA como borrador, nunca como autoridad final. Leé la nota completa en profevale punto com punto ar."
