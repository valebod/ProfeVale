---
article_id: "ART-031"
status: "draft"
title: "Derechos de autor e ilustradores frente a la IA generativa: ¿inspiración humana o copia masiva?"
slug: "derechos-autor-ilustradores-rastreadores-ia"
date: "2026-12-09"
category: "trabajo-y-dignidad"
tags: ["derechos de autor", "artistas", "oficio creativo", "robots.txt", "IA generativa"]
read_time: "3 min"
summary: "Una investigación de la Universidad de California en San Diego y la Universidad de Chicago encuestó a 203 artistas profesionales y comprobó que, aunque la gran mayoría quiere proteger sus obras de los rastreadores de IA, las barreras técnicas y plataformas les quitan poder real."
source_url: "https://arxiv.org/abs/2411.15091"
source_doi: "arXiv:2411.15091"
source_title: "Somesite I Used To Crawl: Awareness, Agency and Efficacy in Protecting Content Creators From AI Crawlers"
source_citation: "Liu, E., Luo, E., Shan, S., Voelker, G. M., Zhao, B. Y., & Savage, S. (2024). Somesite I Used To Crawl: Awareness, Agency and Efficacy in Protecting Content Creators From AI Crawlers. arXiv:2411.15091 (aceptado en ACM IMC)."
image: "img/derechos-autor-ilustradores-rastreadores-ia.jpg"
image_alt: "Ilustración artesanal en plastilina de un taller cálido de dibujo: una ilustradora pinta con acuarelas sobre un tablero de madera rodeada de bocetos, mientras detrás del vidrio de la ventana se asoman pequeños bichitos metálicos con lupas intentando mirar los dibujos."
has_widget: true
nano_banana_style: "soft-claymation"
nano_banana_prompt: "Handcrafted soft claymation stop-motion diorama of a warm sunlit artist studio. A focused clay illustrator in an olive green apron paints botanical sketches with watercolor brushes at a wooden drafting table filled with sketchbooks, colored pencils, and hand-painted pages. Outside the glass window, two tiny harmless-looking clockwork metal beetles with magnifying glasses peek curiously toward the studio glass, separated by a small wooden latch. Rich plasticine textures, shallow depth of field, warm cream (#FAF7F2), deep ocean blue (#005388), warm orange (#EE6E0B), olive green (#75A90F). No text, no letters, no watermarks."
---

## [hook] Si colgaras tus dibujos en la vidriera de tu taller, ¿significaría que cualquiera puede copiarlos para revenderlos?

Cuando un ilustrador, una fotógrafa o un escritor muestra su trabajo en internet para conseguir clientes, hace lo mismo que un artesano que acomoda sus piezas en la vidriera de su local: invita a mirar, conocer su estilo y valorar un oficio construido durante años. Nadie entiende que exhibir una obra en público autorice a una fábrica automatizada a pasar de madrugada, fotocopiar todo el catálogo y entrenar una máquina para imitar ese estilo sin permiso ni pago.

En el debate sobre la inteligencia artificial generativa suele repetirse que las máquinas «aprenden igual que una persona que visita un museo». Pero un equipo de investigadores de la **Universidad de California en San Diego** y la **Universidad de Chicago** —Enze Liu, Elisa Luo, Shawn Shan, Geoffrey M. Voelker, Ben Y. Zhao y Stefan Savage— decidió ir más allá de los discursos y medir qué pasa realmente en la web cuando los creadores intentan proteger sus obras de los rastreadores automáticos de IA (*AI crawlers*).

## [breakdown] Qué encontraron al escuchar a 203 artistas y medir la web

En su estudio *Somesite I Used To Crawl* (publicado en **arXiv** y aceptado en la **ACM Internet Measurement Conference**), los autores analizaron las herramientas que hoy se proponen para frenar el rastreo automático de imágenes y textos —como el archivo `robots.txt`, las etiquetas `NoAI` y los bloqueos activos en red— y realizaron una encuesta detallada a **203 artistas profesionales**.

Los resultados muestran una brecha enorme entre lo que prometen las soluciones técnicas voluntarias y lo que viven los trabajadores creativos todos los días. El equipo organiza esa brecha en tres obstáculos concretos:

- **Falta de información clara (conciencia):** aunque cerca de tres de cada cuatro artistas encuestados expresaron un deseo claro de bloquear a los rastreadores de IA, el **59 % nunca había oído hablar de `robots.txt`**, el viejo archivo de texto creado hace décadas para indicar qué partes de un sitio pueden leer los buscadores. Pedirle a un dibujante que configure reglas técnicas ocultas es como exigirle a un panadero que diseñe su propia cerradura electrónica para que no entren de noche al local.
- **Falta de poder real en las plataformas (agencia):** la mayoría de los ilustradores no administra un servidor propio, sino que publica sus portfolios en plataformas comerciales populares. Los investigadores comprobaron que muchos de esos servicios directamente no permiten editar `robots.txt` ni ofrecen un botón simple para oponerse al rastreo de IA, dejando al creador sin capacidad real de decidir sobre su obra.
- **Límites de los acuerdos voluntarios (eficacia):** incluso cuando un sitio coloca el cartel de «prohibido pasar» mediante `robots.txt`, el protocolo depende por completo de la buena voluntad de quien rastrea. Las mediciones a gran escala del estudio revelaron que varios rastreadores ligados a herramientas de IA ignoran directamente esas señales administrativas, lo que obliga a recurrir a bloqueos técnicos más complejos que pocos artistas individuales pueden sostener solos.

En suma, el problema no es que los creadores «no quieran adaptarse»: el problema es que el sistema actual traslada toda la carga de defenderse a la parte más pequeña, mientras las grandes plataformas extraen trabajo humano a escala industrial.

## [widget] Los tres obstáculos que enfrentan los creadores según la investigación

```json
{
  "type": "interactive-matrix",
  "title": "Por qué hoy cuesta tanto proteger una obra en internet frente a los rastreadores de IA",
  "subtitle": "Tocá cada uno de los tres ejes del estudio de Liu et al. para entender qué falla y qué cambios de fondo se necesitan.",
  "controlsLabel": "Elegí un eje del estudio",
  "sourceNote": "Liu et al. (2024) · Somesite I Used To Crawl (arXiv:2411.15091)",
  "items": [
    {
      "label": "1. Conciencia",
      "tone": "naranja",
      "status": "El 59 % de los 203 artistas no conocía robots.txt",
      "heading": "Herramientas pensadas para técnicos, no para creadores",
      "summary": "Los mecanismos actuales de exclusión exigen conocer archivos y etiquetas de programación que quedan muy lejos del oficio diario de un ilustrador o docente.",
      "doList": [
        "Explicar en lenguaje llano qué opciones existen hoy en cada plataforma antes de subir material original.",
        "Exigir avisos claros y comprensibles por defecto en los sitios donde publican creadores."
      ],
      "avoidList": [
        "Suponer que quien no configuró una regla técnica dio su consentimiento para entrenar modelos.",
        "Cargar al artista individual con tareas de ingeniería informática para defender su sustento."
      ],
      "metaphor": "Es como poner el cartel de «no pase» escrito en código postal escondido detrás de la puerta."
    },
    {
      "label": "2. Agencia",
      "tone": "celeste",
      "status": "Muchas plataformas impiden al autor decidir",
      "heading": "Publicar en un portfolio ajeno quita control",
      "summary": "El estudio analizó servicios masivos de portfolios y alojamientos web y halló que varios no dejan modificar reglas anti-rastreo ni ofrecen interruptores claros.",
      "doList": [
        "Revisar los términos de uso y las opciones de privacidad antes de concentrar toda una obra en una sola plataforma.",
        "Apoyar reclamos colectivos de asociaciones de ilustradores, fotógrafos y autores para exigir controles reales."
      ],
      "avoidList": [
        "Aceptar como inevitable que mostrar trabajo en internet equivalga a cederlo sin condiciones.",
        "Dejar las decisiones de consentimiento solo en manos de intermediarios comerciales."
      ],
      "metaphor": "Como alquilar un local en una galería donde el dueño te impide bajar la persiana cuando cerrás."
    },
    {
      "label": "3. Eficacia",
      "tone": "verde",
      "status": "Los carteles voluntarios se ignoran sin control",
      "heading": "Sin reglas obligatorias, pedir permiso no alcanza",
      "summary": "Las mediciones web mostraron que varios rastreadores simplemente desobedecen las señales voluntarias de exclusión, haciendo insuficiente la autorregulación.",
      "doList": [
        "Promover marcos legales que exijan consentimiento previo (opt-in), transparencia sobre datos de entrenamiento y retribución justa.",
        "Valorar y contratar obra humana original en escuelas, editoriales y proyectos locales."
      ],
      "avoidList": [
        "Confundir la inspiración personal de un aprendiz humano con la extracción automatizada y masiva de miles de obras.",
        "Confiar únicamente en códigos de conducta voluntarios sin auditoría."
      ],
      "metaphor": "Como pintar una línea en la vereda sin ninguna norma municipal que sancione a quien estaciona encima."
    }
  ]
}
```

## [humanistic] Detrás de cada trazo hay tiempo de vida y oficio

Un dibujo, una crónica o una fotografía no brotan de la nada: condensan horas de práctica, errores, mirada propia y el sustento de una familia. Comparar el aprendizaje lento y situado de un ser humano con la absorción industrial de millones de obras ajenas borra una diferencia esencial: cuando una persona se inspira en otra, dialoga con una tradición; cuando un sistema comercial raspa obras sin permiso ni crédito para competir con sus propios autores, vulnera la dignidad del trabajo.

Defender a los creadores no significa frenar la innovación tecnológica, sino recordar una regla elemental de convivencia justa: no se construye el futuro apropiándose gratis del esfuerzo de quienes hacen posible la cultura que disfrutamos todos los días.

## [transparency] Referencia verificada y transparencia

- **Nota elaborada con asistencia de Inteligencia Artificial.**
- **Imagen ilustrativa generada con Nano Banana Pro en Antigravity.**
- **Cita completa:** Liu, E., Luo, E., Shan, S., Voelker, G. M., Zhao, B. Y., & Savage, S. (2024). *Somesite I Used To Crawl: Awareness, Agency and Efficacy in Protecting Content Creators From AI Crawlers*. Aceptado en ACM Internet Measurement Conference (IMC). Disponible en [arXiv (arXiv:2411.15091)](https://arxiv.org/abs/2411.15091).

## [elevenlabs] Guion de Podcast / Voz para ElevenLabs (~2 minutos)

[tono cálido, respetuoso y firme, valorando el oficio humano]

Hola, soy Profe Vale. [pausa 0.6s] Pensá un segundo en la vidriera de un artesano o un ilustrador del barrio. [pausa 0.5s] Si alguien cuelga sus dibujos a la vista para mostrar su oficio y conseguir trabajo, ¿eso autoriza a que una fábrica pase de noche, copie todo su catálogo y fabrique imitaciones para competirle? [pausa 0.7s] Claro que no.

[pausa 0.8s] Sin embargo, algo muy parecido ocurre hoy en internet con los rastreadores automáticos que juntan imágenes y textos para entrenar modelos de inteligencia artificial. [pausa 0.6s] Un equipo de la Universidad de California en San Diego y la Universidad de Chicago —Enze Liu, Ben Zhao, Stefan Savage y colegas— publicó en arXiv el estudio *Somesite I Used To Crawl* (pronunciado "Sámsait ai iúst tu cról"), donde encuestó a **doscientos tres artistas profesionales** y midió cómo funcionan en la práctica las herramientas para frenar ese rastreo.

[pausa 0.8s] ¿Qué encontraron? Tres trabas muy concretas. [pausa 0.5s] Primero, la barrera técnica: aunque la gran mayoría de los artistas quiere bloquear el uso no autorizado de sus obras, el **cincuenta y nueve por ciento nunca había oído hablar de robots punto te equis te**, el archivo técnico que supuestamente sirve para decir «no pasen». [pausa 0.7s] Segundo, la falta de control: muchas plataformas donde publican sus portfolios directamente no les dejan activar ese bloqueo. [pausa 0.7s] Y tercero, que varios rastreadores ligados a la inteligencia artificial simplemente ignoran esas señales voluntarias.

[pausa 0.8s] Detrás de cada ilustración o texto hay años de aprendizaje y el trabajo real de una persona. [pausa 0.6s] La tecnología justa no se construye pidiéndole al creador que levante murallas informáticas solo, sino con consentimiento claro, transparencia y respeto por el oficio humano. [pausa 0.7s] En profevale punto com punto ar, barra artículos, tenés el análisis completo y un mapa interactivo con los tres hallazgos del estudio. [pausa 0.5s] Te espero allá.

## [reel] Guion de Social Reel (45 segundos · Instagram / Facebook / YouTube Shorts)

- **Gancho (0–3 s):** "¿Sabías que casi 6 de cada 10 artistas profesionales nunca oyeron hablar de la herramienta que supuestamente protege sus dibujos de la IA?"
- **Dirección visual / B-roll:**
  - **0–3 s:** Profe Vale a cámara sosteniendo un cuaderno de bocetos dibujado a mano con lápiz.
  - **3–18 s:** Ilustración claymation del taller de la ilustradora pintando con acuarelas mientras bichitos metálicos miran desde afuera de la ventana.
  - **18–34 s:** Placa gráfica en 3 pasos con datos verificados: `203 artistas encuestados` (azul), `59 % no conocía robots.txt` (naranja), `Varias plataformas no dejan bloquear` (verde).
  - **34–45 s:** Profe Vale cerrando a cámara invitando a valorar y defender el trabajo creativo humano.
- **Textos en pantalla (overlays):**
  - `0–3 s`: **Artistas frente a rastreadores de IA: ¿quién los protege?**
  - `8–17 s`: **Mostrar tu obra en vidriera no es regalarla**
  - `18–33 s`: **Estudio con 203 artistas: 59 % no conocía robots.txt**
  - `35–45 s`: **Consentimiento y respeto al oficio · profevale.com.ar/articulos**
- **Guion hablado (45 segundos):**
  "¿Sabías que casi seis de cada diez artistas profesionales nunca oyeron hablar de robots punto te equis te, el archivo que supuestamente frena a los rastreadores de inteligencia artificial? Lo comprobó un estudio de universidades de Estados Unidos con doscientos tres artistas publicado en arXiv. Aunque la mayoría quiere proteger sus obras, muchas plataformas ni siquiera les dejan configurar ese bloqueo, y varios rastreadores lo ignoran igual. Mostrar tu trabajo en una vidriera nunca significó autorizar la copia masiva. Cuidar la cultura también es exigir reglas claras de consentimiento. Leé la nota completa en profevale punto com punto ar."
