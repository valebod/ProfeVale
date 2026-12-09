---
article_id: "ART-032"
status: "published"
title: "AI-Washing y ética de vitrina: cómo distinguir un compromiso real de una campaña de marketing"
slug: "ai-washing-etica-vitrina-the-box-pie"
date: "2026-12-09"
category: "filosofia-y-sociedad"
tags: ["ética en IA", "ethics washing", "AI Ethics Lab", "transparencia", "pensamiento crítico"]
read_time: "3 min"
summary: "Cómo distinguir entre la ética de vitrina y un compromiso real en inteligencia artificial: tres pilares concretos —autonomía, daño y beneficio, y justicia— para evaluar cualquier sistema más allá del marketing."
source_url: "https://aiethicslab.com/big-picture/"
source_doi: "watchdog:aiethicslab-box-pie-model"
source_title: "The Box & PiE Model: Operationalizing AI Ethics Beyond Ethics Washing (Dynamics of AI Principles)"
source_citation: "Canca, C. & AI Ethics Lab. Dynamics of AI Principles ('The Box') & Puzzle-solving in Ethics (PiE) Model. AI Ethics Lab. Disponible en https://aiethicslab.com/big-picture/."
image: "img/ai-washing-etica-vitrina-the-box-pie.jpg"
image_alt: "Fotografía editorial en película 35 mm de un banco de trabajo de roble iluminado por luz natural de ventana: tres piezas de rompecabezas de madera maciza en azul profundo, naranja terracota y verde oliva encastradas entre sí, junto a cuadernos de lino sin texto, bocetos geométricos, un lápiz de dibujo, un calibre de latón y una taza de cerámica."
has_widget: true
nano_banana_style: "editorial-35mm"
nano_banana_prompt: "Warm editorial 35mm documentary still-life photograph shot on Kodak Portra 400 inside a sunlit design studio, viewed from a slight overhead three-quarter angle. On a natural oak workbench rest three interlocking handcrafted matte wooden puzzle blocks in deep ocean blue (#005388), warm terracotta orange (#EE6E0B), and olive green (#75A90F), alongside unbleached linen notebooks, clean hand-drawn geometric sketches without text, a wooden drafting pencil, a brass caliper, and a stoneware mug under soft afternoon window light. No people, no text, no logos, no watermarks."
---

## [hook] Si un restaurante cuelga un cartel que dice «cocina impecable», pero nunca te deja ver ni la habilitación ni las fechas de vencimiento, ¿le creés?

En los últimos años, casi todas las grandes empresas tecnológicas publicaron páginas muy prolijas declarando que su inteligencia artificial es «justa, transparente, responsable y centrada en el ser humano». Las palabras suenan tan bien que nadie podría estar en contra. Sin embargo, cuando una herramienta discrimina en un crédito, recopila datos sin aviso o deja sin respuesta a un ciudadano, ese folleto de buenos deseos sirve de muy poco.

En el mundo de la ética tecnológica, esa práctica tiene nombre propio: ***ethics washing*** o **ética de vitrina** (y su pariente cercano, el *AI-washing*). Se trata de exhibir listas bonitas de principios generales para mejorar la imagen pública o frenar regulaciones, sin cambiar de verdad cómo se construye ni cómo se audita un sistema. Pero bajar la ética de la declaración al taller diario es posible si contamos con herramientas prácticas para mirar qué pasa puertas adentro.

## [breakdown] Del folleto al taller: el enfoque PiE y los tres pilares de «The Box»

Muchas organizaciones caen en uno de dos extremos igual de ineficaces. Por un lado, la **ética de vitrina**, que se queda en frases lindas sin consecuencias prácticas. Por el otro, la **ética policial** (*ethics policing*), que trata a los especialistas en ética como inspectores que llegan recién al final del proyecto, con una planilla burocrática para poner un sello de aprobado cuando el producto ya está terminado y casi nada se puede modificar.

Para romper esa falsa disyuntiva, el laboratorio interdisciplinario **AI Ethics Lab** propuso el **modelo PiE** (*Puzzle-solving in Ethics*, o «resolución de rompecabezas en ética»). La idea es tan concreta como armar un mueble o diseñar una casa segura: la ética no es el barniz que se pasa al final, sino parte de la estructura desde el primer plano. Ingenieros, filósofos, juristas y usuarios trabajan juntos durante todo el ciclo de vida de un sistema, resolviendo dilemas como piezas de un rompecabezas antes de que lleguen a dañar a alguien.

¿Y cómo saber si una empresa o institución está cumpliendo de verdad y no solo haciendo marketing? La herramienta visual **The Box** baja los grandes principios abstractos a **tres pilares medibles**:

- **Autonomía:** revisa si las personas conservan control y supervisión humana, si reciben información comprensible, si hay transparencia real, consentimiento genuino y respeto por la privacidad.
- **Daño y beneficio:** evalúa si la herramienta es precisa, confiable y segura, y qué impacto concreto produce en el bienestar cotidiano de quienes la usan o la padecen.
- **Justicia:** examina cómo se reparten los beneficios y los riesgos, si evita la discriminación, si protege a las poblaciones vulnerables y, sobre todo, si existe **rendición de cuentas y derecho a reclamar** (*contestability*) cuando el sistema se equivoca.

Pensalo como revisar la etiqueta y los controles reales de un alimento, en lugar de quedarte con la sonrisa del envase. Cuando una empresa habla de «IA ética», estas tres preguntas permiten separar enseguida el compromiso verificable de la propaganda.

## [widget] Los tres pilares de «The Box» para detectar ética de vitrina

```json
{
  "type": "interactive-matrix",
  "title": "Tres preguntas clave para evaluar cualquier sistema de IA",
  "subtitle": "Tocá cada pilar de The Box para distinguir entre una promesa de marketing y garantías verificables para las personas.",
  "controlsLabel": "Elegí un pilar ético",
  "sourceNote": "Marco práctico The Box & PiE · AI Ethics Lab (ver referencia completa abajo)",
  "items": [
    {
      "label": "1. Autonomía",
      "tone": "celeste",
      "status": "Control humano, consentimiento y privacidad",
      "heading": "¿Podés entender qué hace el sistema y elegir si participás?",
      "summary": "La autonomía se sostiene cuando el usuario conserva capacidad de decisión real: sabe que está interactuando con IA, entiende sus límites y puede decir que no.",
      "doList": [
        "Buscar avisos claros de uso de IA, opciones simples de privacidad y supervisión humana real.",
        "Preguntar qué datos se guardan y si es posible desactivar el uso comercial o de entrenamiento."
      ],
      "avoidList": [
        "Confiar en sistemas que esconden su funcionamiento detrás de textos legales imposibles de leer.",
        "Aceptar procesos cerrados donde no podés elegir atención humana."
      ],
      "metaphor": "Como un contrato de alquiler bien escrito: entendés cada cláusula antes de firmar, sin letra chica engañosa."
    },
    {
      "label": "2. Daño y beneficio",
      "tone": "naranja",
      "status": "Precisión, seguridad y bienestar real",
      "heading": "¿Aporta un beneficio comprobado sin exponer a riesgos evitables?",
      "summary": "Este pilar exige demostrar que la tecnología es confiable y segura en condiciones reales, no solo en una presentación comercial de laboratorio.",
      "doList": [
        "Pedir pruebas independientes de eficacia antes de adoptar herramientas en escuelas, hospitales o bancos.",
        "Evaluar si el beneficio es para las personas o solo para reducir costos a costa de peor calidad."
      ],
      "avoidList": [
        "Adoptar una app solo porque anuncia «IA de última generación» sin mostrar resultados verificados.",
        "Minimizar errores frecuentes tratándolos como «efectos secundarios menores»."
      ],
      "metaphor": "Como un puente peatonal: antes de inaugurar la cinta, se prueba cuánto peso resiste de verdad."
    },
    {
      "label": "3. Justicia",
      "tone": "verde",
      "status": "Equidad, protección de vulnerables y reclamo",
      "heading": "¿A quién beneficia, a quién perjudica y ante quién se reclama?",
      "summary": "La justicia exige revisar que las cargas no recaigan siempre sobre los más vulnerables y garantizar un canal humano y ágil para impugnar errores.",
      "doList": [
        "Preguntar quién se hace responsable legal y humanamente si el algoritmo comete un error.",
        "Exigir evaluaciones de sesgo sobre grupos etarios, educativos y socioeconómicos diversos."
      ],
      "avoidList": [
        "Creer que un sistema es «neutral» solo porque usa matemáticas.",
        "Tolerar respuestas automáticas que impiden apelar una decisión injusta."
      ],
      "metaphor": "Como un juzgado o una escuela justa: siempre tiene que existir una puerta abierta para ser escuchado."
    }
  ]
}
```

## [humanistic] La ética verdadera se nota cuando incomoda al negocio

Cualquier cartel queda lindo en la pared cuando no cuesta nada colgarlo. La prueba real de un compromiso ético aparece cuando proteger a las personas exige frenar un lanzamiento apurado, corregir un sesgo costoso o resignar una ganancia rápida porque el diseño vulnera la dignidad de alguien.

Como ciudadanos, docentes y familias, aprender a hacer buenas preguntas nos devuelve un lugar activo frente a la tecnología. No hace falta saber programar para desenmascarar la ética de vitrina: alcanza con preguntar dónde está el control humano, qué pruebas reales de seguridad existen y quién responde si algo sale mal.

## [transparency] Referencia verificada y transparencia

- **Nota elaborada con asistencia de Inteligencia Artificial.**
- **Imagen ilustrativa generada con Nano Banana Pro en Antigravity.**
- **Cita completa:** Canca, C. & AI Ethics Lab. *Dynamics of AI Principles ("The Box") & Puzzle-solving in Ethics (PiE) Model*. Boston: AI Ethics Lab. Disponible en [AI Ethics Lab — The Big Picture](https://aiethicslab.com/big-picture/).

## [elevenlabs] Guion de Podcast / Voz para ElevenLabs (~2 minutos)

[tono cálido, lúcido y conversacional, ideal para escuchar tomando unos mates]

Hola, soy Profe Vale. [pausa 0.6s] Pensá en esto: si entrás a un comercio que tiene un cartel gigante diciendo «calidad garantizada», pero nadie te muestra la fecha de vencimiento ni te da factura para reclamar si algo viene fallado... ¿alcanza con el cartel? [pausa 0.7s] Por supuesto que no.

[pausa 0.8s] Bueno, en el mundo de la inteligencia artificial pasa algo muy parecido y tiene nombre propio: ***ethics washing*** (pronunciado "ézics wóshing"), o ética de vitrina. [pausa 0.6s] Muchas empresas publican hermosos listados de valores —justicia, transparencia, respeto humano— que sirven para mejorar su imagen pública, pero que después no se traducen en controles reales cuando un sistema se equivoca.

[pausa 0.8s] Para pasar de las palabras lindas a la práctica, el enfoque desarrollado por el laboratorio **AI Ethics Lab** (pronunciado "Ei-ái ézics lab") propone dos herramientas muy claras. [pausa 0.6s] La primera es el **modelo PiE**, que significa resolver dilemas éticos como un rompecabezas desde el primer día de diseño, con equipos diversos, en lugar de poner un sello burocrático al final cuando ya es tarde.

[pausa 0.8s] Y la segunda herramienta se llama **The Box** (pronunciado "De box"), una brújula práctica organizada en tres grandes pilares: **Autonomía**, para revisar si entendés qué hace el sistema y conservás control humano; **Daño y beneficio**, para comprobar que la herramienta es segura y confiable de verdad; y **Justicia**, para verificar que no discrimina y que siempre tenés ante quién reclamar si falla.

[pausa 0.8s] No hace falta saber programación para distinguir el marketing del cuidado real: alcanza con animarnos a hacer estas tres preguntas. [pausa 0.6s] En profevale punto com punto ar, barra artículos, tenés la guía interactiva de The Box para usar en tu escuela, tu trabajo o tu familia. [pausa 0.5s] Te espero allá.

## [reel] Guion de Social Reel (45 segundos · Instagram / Facebook / YouTube Shorts)

- **Gancho (0–3 s):** "¿Cómo saber si una empresa hace «IA ética» de verdad o solo te vende marketing?"
- **Dirección visual / B-roll:**
  - **0–3 s:** Profe Vale a cámara sosteniendo un folleto brillante y dándolo vuelta para mirar si tiene letra chica atrás.
  - **3–18 s:** Fotografía editorial 35 mm de tres piezas de rompecabezas de madera en azul, naranja y verde encastradas sobre un banco de trabajo junto a cuadernos y bocetos geométricos bajo luz natural.
  - **18–34 s:** Placa gráfica limpia con los 3 pilares de *The Box* en colores ProfeVale: `1. Autonomía` (celeste), `2. Daño y beneficio` (naranja), `3. Justicia y reclamo` (verde).
  - **34–45 s:** Profe Vale cerrando a cámara invitando a guardar las tres preguntas como filtro crítico cotidiano.
- **Textos en pantalla (overlays):**
  - `0–3 s`: **¿IA ética real o pura «ética de vitrina»?**
  - `8–17 s`: **Un cartel bonito sin controles es marketing (ethics washing)**
  - `18–33 s`: **3 pilares clave: 1. Autonomía · 2. Seguridad · 3. Justicia**
  - `35–45 s`: **Guardá estas 3 preguntas · profevale.com.ar/articulos**
- **Guion hablado (45 segundos):**
  "¿Cómo distinguís cuando una empresa tecnológica hace ética en inteligencia artificial de verdad o solo marketing de vitrina? Para salir de los folletos vacíos, conviene evaluar cualquier sistema con tres pilares muy simples. Uno, Autonomía: ¿sabés que usás IA y podés decidir? Dos, Daño y beneficio: ¿probaron que es segura en la vida real? Y tres, Justicia: ¿a quién le reclamás si el algoritmo se equivoca? No hace falta ser programador para cuidar tus derechos; alcanza con hacer buenas preguntas. Encontrá la guía completa en profevale punto com punto ar."
