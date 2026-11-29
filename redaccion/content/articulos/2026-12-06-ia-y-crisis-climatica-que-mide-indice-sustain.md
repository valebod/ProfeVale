---
article_id: "ART-024"
status: "draft"
title: "¿La IA salvará al planeta o profundiza la crisis climática? Lo que mide el índice SustAIn"
slug: "ia-y-crisis-climatica-que-mide-indice-sustain"
date: "2026-12-06"
category: "filosofia-y-sociedad"
tags: ["sostenibilidad", "clima", "AlgorithmWatch", "SustAIn", "greenwashing", "ética IA"]
read_time: "3 min"
summary: "El proyecto SustAIn, impulsado por AlgorithmWatch junto al IÖW y la TU Berlin, propone 19 criterios y 67 indicadores para evaluar si un sistema de inteligencia artificial realmente cuida el ambiente, el trabajo humano y la justicia social."
source_url: "https://algorithmwatch.org/en/sustain/"
source_doi: "watchdog:algorithmwatch-sustain-index"
source_title: "SustAIn: The Sustainability Index for Artificial Intelligence"
source_citation: "Rohde, F., Wagner, J., Meyer, A., Reinhard, P., Voss, M., Petschow, U., & Mollen, A. (2021–2023). SustAIn: The Sustainability Index for Artificial Intelligence (SCAIS Framework). Berlín: AlgorithmWatch, Institute for Ecological Economy Research (IÖW) y DAI-Labor (TU Berlin), con financiamiento del Ministerio Federal de Medio Ambiente de Alemania (BMUV)."
image: "img/ia-y-crisis-climatica-que-mide-indice-sustain.jpg"
image_alt: "Ilustración artesanal en plastilina de una balanza de madera y bronce sobre una mesa de cocina luminosa: en un platillo descansan una planta verde, una jarra de agua cristalina y herramientas manuales, y en el otro un pequeño servidor gris conectado por cables gruesos que una mano humana inspecciona con una lupa."
has_widget: true
nano_banana_style: "soft-claymation"
nano_banana_prompt: "Handcrafted soft claymation stop-motion diorama on a sunlit wooden kitchen table. An antique brass-and-wood balance scale sits at the center: on one pan rest a lush small potted green plant, a glass pitcher of clear water, and tiny handcrafted clay people holding hands; on the other pan sits a chunky matte-gray mini data server rack with thick cables being examined closely by a gentle sculpted clay human hand holding a wooden magnifying glass. Warm paper cream (#FAF7F2), deep ocean blue (#005388), muted orange (#EE6E0B), and olive green (#75A90F). Soft cinematic studio lighting, tactile clay fingerprints, shallow depth of field. No text, no numbers, no watermarks."
---

## [hook] Si te venden una heladera “ecológica” pero nunca te muestran cuánto gasta de luz, ¿le creerías?

Cada vez que compramos un electrodoméstico en casa miramos esa etiqueta de colores con letras que nos avisa si ahorra electricidad o si va a disparar la factura a fin de mes. Nadie se conforma con que el vendedor diga “es muy verde” sin mostrar un solo número. Sin embargo, cuando hablamos de inteligencia artificial, muchas empresas nos prometen que sus sistemas van a salvar el clima, optimizar cosechas y cuidar el planeta, mientras esconden bajo la alfombra cuánta energía eléctrica, cuánta agua y cuánto trabajo precario exige mantener funcionando esas máquinas.

Para correr ese velo y desarmar el marketing verde vacío —eso que hoy se conoce como *greenwashing*—, el observatorio europeo **AlgorithmWatch**, junto al **Instituto de Investigación en Economía Ecológica (IÖW)** y el laboratorio de inteligencia artificial distribuida de la **Universidad Técnica de Berlín (TU Berlin)**, desarrolló el proyecto **SustAIn**: el primer Índice de Sostenibilidad para la Inteligencia Artificial.

## [breakdown] Qué mide el índice SustAIn, en palabras simples

El equipo liderado por investigadoras e investigadores como Friederike Rohde, Ulrich Petschow, Josephin Wagner y Anne Mollen partió de una crítica muy clara: muchos códigos de “ética en IA” de las grandes tecnológicas se quedan en buenas intenciones cosméticas, pero ignoran el impacto material y social completo de lo que construyen. Como respuesta, crearon el marco **SCAIS** (*Sustainability Criteria and Indicators for Artificial Intelligence Systems*), un mapa público con **19 criterios y 67 indicadores concretos** alineados con los Objetivos de Desarrollo Sostenible de la ONU y los límites ecológicos del planeta.

Pensalo como revisar la receta entera de una comida, no solo la foto linda del plato terminado. SustAIn evalúa un sistema de IA a lo largo de **todo su ciclo de vida**: desde la extracción de minerales para fabricar chips y el consumo eléctrico de los centros de datos, hasta la forma en que se entrenan los modelos, cómo se usan en la vida diaria y qué pasa cuando se descartan.

Para lograr esa mirada integral, el índice se apoya en tres grandes pilares inseparables:

- **Sostenibilidad ambiental:** mide el consumo de energía, las emisiones de gases de efecto invernadero y el uso de recursos naturales. Los casos prácticos analizados en sectores como energía, movilidad y comercio electrónico muestran un riesgo clave conocido como *efecto rebote*: a veces una IA ahorra un poco de energía en una red eléctrica, pero el salto descomunal en potencia de cálculo que necesita para funcionar termina comiéndose ese ahorro.
- **Sostenibilidad social:** observa si el sistema respeta los derechos humanos, evita la discriminación automática y garantiza condiciones laborales dignas para quienes etiquetan datos detrás de escena, tareas muchas veces invisibles y mal pagas.
- **Sostenibilidad económica:** vigila que la inteligencia artificial no concentre todavía más el poder económico en unas pocas corporaciones gigantes, dejando sin margen a pequeños proyectos, cooperativas o iniciativas locales.

Además de la investigación, SustAIn publicó una **herramienta abierta de autoevaluación** con lógica de semáforo, pensada para que organizaciones, gobiernos y desarrolladores puedan auditar sus propios sistemas antes de salir a presumir de sostenibilidad.

## [widget] Los tres pilares del índice SustAIn para evaluar cualquier IA

```json
{
  "type": "interactive-matrix",
  "title": "Cómo desarmar el marketing verde en inteligencia artificial según SustAIn",
  "subtitle": "Explorá las tres dimensiones que AlgorithmWatch y el IÖW proponen revisar a lo largo de todo el ciclo de vida de un sistema.",
  "controlsLabel": "Seleccioná un pilar de sostenibilidad",
  "sourceNote": "AlgorithmWatch & IÖW · Proyecto SustAIn (19 criterios y 67 indicadores del marco SCAIS)",
  "items": [
    {
      "label": "Pilar ambiental",
      "tone": "verde",
      "status": "Límites planetarios · Energía y ciclo de vida",
      "heading": "Mirar la cuenta real de electricidad, agua y minerales",
      "summary": "Evalúa la huella completa de hardware, entrenamiento y uso cotidiano, advirtiendo sobre el efecto rebote cuando el gasto de cómputo anula los ahorros prometidos.",
      "doList": [
        "Preguntar si el problema realmente necesita una IA enorme o se resuelve con una herramienta simple y de bajo consumo.",
        "Exigir datos públicos sobre emisiones y consumo energético de los centros de datos."
      ],
      "avoidList": [
        "Creer en eslóganes ecológicos sin mediciones verificables de punta a punta.",
        "Imaginar que la nube digital es etérea y no tiene impacto físico en el territorio."
      ],
      "metaphor": "Como comprar un auto que presume bajo consumo en ruta pero necesita cambiar todo el motor cada dos meses."
    },
    {
      "label": "Pilar social",
      "tone": "azul",
      "status": "Derechos humanos · Trabajo justo y no discriminación",
      "heading": "No hay tecnología sostenible si lastima a las personas",
      "summary": "Revisa la transparencia, la autonomía humana, la ausencia de sesgos discriminatorios y las condiciones de trabajo de quienes entrenan y moderan los datos.",
      "doList": [
        "Verificar quién controla las decisiones y si existe responsabilidad humana clara.",
        "Incluir en el debate el trabajo invisible que sostiene el entrenamiento de los modelos."
      ],
      "avoidList": [
        "Separar el cuidado ambiental del cuidado de la dignidad laboral y la cohesión social."
      ],
      "metaphor": "Una fruta orgánica pierde su sentido si para cosecharla se explotó a quienes trabajaron la tierra."
    },
    {
      "label": "Pilar económico",
      "tone": "naranja",
      "status": "Mercado justo · Límites a la concentración",
      "heading": "Evitar que unas pocas plataformas concentren todo el tablero",
      "summary": "Analiza si un sistema de IA fortalece ecosistemas diversos y abiertos o si refuerza monopolios tecnológicos que dejan afuera a actores locales.",
      "doList": [
        "Valorar estándares abiertos, auditorías independientes y competencia justa.",
        "Apoyar compras públicas que exijan criterios de sostenibilidad verificados."
      ],
      "avoidList": [
        "Confundir innovación tecnológica con dependencia absoluta de un solo proveedor gigante."
      ],
      "metaphor": "Como un barrio sano donde conviven varios almacenes y oficios, en lugar de depender de una sola persiana."
    }
  ]
}
```

## [humanistic] Cuidar la casa común empieza por hacer las preguntas incómodas

Detrás del debate técnico sobre chips y servidores aparece una pregunta profundamente humana y cotidiana: ¿para qué usamos nuestro ingenio? Cuando reducimos la sostenibilidad a una campaña publicitaria con hojas verdes en la pantalla, nos engañamos a nosotros mismos. Cuidar la casa común implica reconocer que vivimos en un planeta con recursos finitos y en comunidades formadas por personas de carne y hueso.

El valor del índice SustAIn es que nos devuelve una brújula sensata para el sentido común ciudadano. No propone rechazar la ciencia ni volver al pasado, sino poner límites razonables: usar inteligencia artificial solo cuando aporta un bien real, medir con honestidad cuánto cuesta en energía y en dignidad humana, y recordar que ninguna promesa de eficiencia futura justifica descuidar el agua, el clima y el prójimo hoy.

## [transparency] Referencia verificada y transparencia

- **Nota elaborada con asistencia de Inteligencia Artificial.**
- **Imagen ilustrativa generada con Nano Banana Pro en Antigravity.**
- **Cita completa:** Rohde, F., Wagner, J., Meyer, A., Reinhard, P., Voss, M., Petschow, U., & Mollen, A. (2021–2023). *SustAIn: The Sustainability Index for Artificial Intelligence* (SCAIS Framework). Berlín: AlgorithmWatch, Institute for Ecological Economy Research (IÖW) y DAI-Labor (TU Berlin). Disponible en [AlgorithmWatch — SustAIn: The Sustainability Index for Artificial Intelligence](https://algorithmwatch.org/en/sustain/).

## [elevenlabs] Guion de Podcast / Voz para ElevenLabs (~2 minutos)

[tono cálido, cercano y reflexivo, ritmo pausado de conversación]

Hola, soy Profe Vale. [pausa 0.6s] Cuando comprás una heladera o un lavarropas, seguro mirás esa etiqueta de colores que te dice si ahorra luz o si te va a disparar la boleta. [pausa 0.5s] Ahora, ¿qué pasa cuando una empresa tecnológica nos promete que su inteligencia artificial va a salvar el planeta, pero nunca nos muestra cuánta electricidad, agua y trabajo humano consume por detrás?

[pausa 0.8s] Para desarmar ese marketing verde vacío, el observatorio europeo AlgorithmWatch (pronunciado "Álgoridm Uoch"), junto al Instituto de Investigación en Economía Ecológica de Alemania y la Universidad Técnica de Berlín, creó el proyecto SustAIn (pronunciado "Sastéin"): un índice de sostenibilidad pensado específicamente para sistemas de inteligencia artificial.

[pausa 0.7s] En lugar de quedarse en frases lindas, el equipo armó un mapa concreto de diecinueve criterios y sesenta y siete indicadores que revisan toda la vida de una tecnología, desde los minerales del hardware hasta el momento en que se descarta. [pausa 0.6s] Y lo organiza en tres pilares inseparables: el ambiental, el social y el económico.

[pausa 0.8s] En lo ambiental, advierten sobre el famoso efecto rebote: a veces una IA ahorra algo de energía en una tarea, pero el consumo enorme de sus centros de datos termina borrando ese beneficio. [pausa 0.6s] En lo social, miran los derechos humanos y las condiciones laborales de quienes etiquetan datos en la sombra. [pausa 0.6s] Y en lo económico, vigilan que la tecnología no concentre todavía más poder en unas pocas manos gigantes.

[pausa 0.8s] Cuidar nuestra casa común empieza por preguntar sin miedo qué hay detrás de la pantalla. [pausa 0.6s] Si querés explorar los tres pilares de SustAIn en detalle, te espero en profevale punto com punto ar, barra artículos. [pausa 0.5s] Hasta la próxima.

## [reel] Guion de Social Reel (45 segundos · Instagram / Facebook / YouTube Shorts)

- **Gancho (0-3 s):** "Si una heladera tiene etiqueta de consumo eléctrico, ¿por qué aceptamos promesas verdes de la IA a ciegas?"
- **Dirección visual / B-roll:**
  - **0-3 s:** Profe Vale señala una etiqueta real de eficiencia energética en un electrodoméstico doméstico y mira a cámara con una sonrisa serena.
  - **3-18 s:** Ilustración en claymation de la balanza con la planta, el agua y el pequeño servidor siendo inspeccionado con lupa, con paneo suave.
  - **18-33 s:** Plano medio de Profe Vale marcando con los dedos los 3 pilares de SustAIn: "Ambiental", "Social", "Económico".
  - **33-45 s:** Placa de cierre limpia en crema `#FAF7F2` y verde `#75A90F` citando `AlgorithmWatch · SustAIn` y `profevale.com.ar/articulos`.
- **Textos en pantalla (overlays):**
  - `0-3 s`: **¿IA ecológica o marketing verde?**
  - `8-18 s`: **Índice SustAIn: 19 criterios y 67 indicadores** *(AlgorithmWatch / IÖW)*
  - `20-33 s`: **1. Ambiente y energía · 2. Derechos y trabajo · 3. Economía sin monopolios**
  - `35-45 s`: **Cuidar la casa común · profevale.com.ar/articulos**
- **Guion hablado (45 segundos):**
  "Si una heladera tiene etiqueta de consumo eléctrico, ¿por qué aceptamos promesas verdes de la IA a ciegas? Para frenar el marketing vacío, AlgorithmWatch y el Instituto de Economía Ecológica de Alemania crearon SustAIn, un índice con diecinueve criterios y sesenta y siete indicadores. Evalúa toda la vida de un algoritmo en tres patas: cuánto gasta de energía y agua, si respeta derechos y trabajo digno, y si evita concentrar todo el poder en pocas manos. Porque la nube no es invisible: tiene cables, luz y impacto real. Conocé los criterios completos en profevale punto com punto ar."
