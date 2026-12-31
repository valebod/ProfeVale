---
article_id: "ART-044"
status: "published"
publish_priority: "Inmediata"
publish_hour: "11:00"
title: "Cláusulas mordaza en la IA: cuando la letra chica prohíbe probar si una herramienta funciona bien"
slug: "clausulas-mordaza-prohiben-evaluar-ia"
date: "2026-12-19"
category: "sesgos-y-derechos"
tags: ["transparencia", "auditoría", "derechos digitales", "consumidores", "evaluación"]
read_time: "3 min"
summary: "Un análisis difundido en diciembre de 2026 alerta sobre el avance de «cláusulas mordaza» en licencias y términos de uso que prohíben evaluar, comparar o publicar fallas de sistemas de inteligencia artificial y bases de datos."
source_url: "https://hai.stanford.edu/news/benchmarking-is-central-to-ai-but-you-might-be-sued-for-it"
source_doi: "watchdog:stanford-hai-benchmark-gag-clauses-2026"
source_title: "Benchmarking Is Central to AI. But You Might Be Sued for It"
source_citation: "Lynch, S. (2026, 8 de diciembre). Benchmarking Is Central to AI. But You Might Be Sued for It. Stanford Institute for Human-Centered Artificial Intelligence (HAI). Disponible en https://hai.stanford.edu/news/benchmarking-is-central-to-ai-but-you-might-be-sued-for-it."
image: "img/clausulas-mordaza-prohiben-evaluar-ia.jpg"
image_alt: "Fotografía editorial en película de 35 mm en el hall de un laboratorio de metrología: una balanza analógica de latón con pesas metálicas calibradas y un sello de lacre rojo cerrado sobre una carpeta gris encima de una mesada de acero inoxidable cepillado, junto a un ventanal industrial con luz fría de mañana."
has_widget: true
nano_banana_style: "editorial-35mm"
nano_banana_prompt: "Editorial 35mm Kodak Portra 400 documentary still-life photograph inside a quiet metrology testing workshop in crisp cool morning window light: on a brushed stainless-steel workbench sit a classic brass mechanical balance scale with calibrated metal weights and a heavy grey archival folder sealed with a matte red wax stamp and cotton twine. Rich analog film grain, shallow depth of field, cool daylight tones with warm brass and deep blue accents, no readable text, no logos, no screens."
---

## [hook] ¿Comprarías un auto si el contrato prohibiera que un mecánico independiente pruebe si los frenos responden?

Cuando elegimos una heladera, un medicamento o un auto, confiamos en que existen organismos públicos, asociaciones de consumidores y periodistas especializados que pueden probar el producto por fuera de la fábrica y contar si cumple lo que promete. Nadie aceptaría una garantía que diga: *«Prohibido medir cuánto consume o publicar si falla»*.

Sin embargo, en el mundo de la inteligencia artificial esa práctica está creciendo en silencio. Un informe publicado en diciembre de 2026 documenta cómo cada vez más empresas tecnológicas y proveedoras de datos incluyen **«cláusulas mordaza de evaluación»** dentro de sus contratos y términos de uso: líneas en letra chica que prohíben legalmente evaluar, comparar o verificar la exactitud de sus sistemas.

## [breakdown] Qué bloquean estas cláusulas y por qué nos deja a ciegas

En inteligencia artificial, evaluar y comparar de manera independiente —lo que en el ámbito técnico se llama *benchmarking*— es la única forma seria de saber si un sistema comete errores graves, discrimina a ciertos grupos o inventa datos. Cuando esas pruebas quedan prohibidas por contrato, el usuario común queda frente a una caja cerrada: solo escucha la publicidad del fabricante.

El relevamiento difundido en diciembre de 2026 expone tres situaciones concretas que muestran hasta dónde llega esta traba:

- **Estudios frenados sobre datos públicos:** un proveedor comercial de bases de datos exigió retirar un trabajo académico que auditaba la calidad de registros inmobiliarios, invocando una cláusula que prohibía explícitamente «evaluar, comparar, medir o verificar la exactitud» de la información.
- **Diferencias ocultas en pantallas cotidianas:** en términos de uso de asistentes conversacionales muy populares aparecieron restricciones contra la captura automática de respuestas desde la pantalla común que usa el público (aunque sí se permitiera por canales técnicos pagos), lo que puede impedir investigar si la versión gratuita ofrece respuestas más sesgadas o menos precisas.
- **Contratos educativos y profesionales atados:** al negociar licencias de software de inteligencia artificial para el ámbito jurídico, un proveedor multimillonario intentó incluir la prohibición expresa de «probar o reseñar» su herramienta.

Frente a la repetición de estos bloqueos, equipos de investigación comenzaron a reunir un archivo cercano a **100.000 documentos** de términos de servicio y licencias para medir qué tan extendidas están estas cláusulas en toda la industria. El riesgo es claro: sin auditorías independientes, ni las escuelas, ni los hospitales, ni los ciudadanos pueden saber qué funciona bien y qué falla antes de contratar un servicio.

## [widget] Cómo operan las cláusulas mordaza y qué deberíamos exigir

```json
{
  "type": "interactive-matrix",
  "title": "Tres candados silenciosos en la letra chica de la IA",
  "subtitle": "Tocá cada categoría para entender qué prohíben hoy algunos contratos y por qué la evaluación independiente protege a toda la sociedad.",
  "controlsLabel": "Elegí un frente de análisis",
  "sourceNote": "Informe sobre cláusulas mordaza de evaluación en contratos de IA (Stanford HAI, diciembre 2026) · Referencia al pie",
  "items": [
    {
      "label": "Prohibir verificar datos",
      "tone": "azul",
      "status": "Candado 1 · Calidad oculta",
      "heading": "Cuando no se puede comprobar si la base de datos tiene errores",
      "summary": "Algunas licencias de proveedores de datos prohíben expresamente evaluar, comparar o verificar la exactitud de los registros que venden.",
      "doList": [
        "Exigir excepciones claras para investigación científica y auditorías de interés público.",
        "Transparentar el margen de error antes de usar datos en decisiones sobre personas."
      ],
      "avoidList": [
        "Aceptar contratos que impidan revisar si un registro público o comercial está desactualizado.",
        "Ocultar fallas de calidad bajo reclamos de propiedad contractual."
      ],
      "metaphor": "Como comprar una balanza de almacén con una faja que prohíbe pesar un kilo de azúcar para ver si marca bien."
    },
    {
      "label": "Bloquear pruebas de pantalla",
      "tone": "naranja",
      "status": "Candado 2 · Uso cotidiano",
      "heading": "Lo que ve el ciudadano común también debe poder auditarse",
      "summary": "Restringir la recolección de pruebas en la interfaz web que usa la gente impide detectar diferencias de calidad respecto de las versiones técnicas.",
      "doList": [
        "Permitir que periodistas, docentes y observatorios evalúen la herramienta tal como la usa la ciudadanía.",
        "Documentar cambios de comportamiento tras cada actualización del sistema."
      ],
      "avoidList": [
        "Limitar las auditorías únicamente a versiones técnicas pagas que no reflejan la experiencia real.",
        "Amenazar con bloqueos de cuenta a quienes documentan sesgos visibles."
      ],
      "metaphor": "Como dejar inspeccionar solo el modelo de exposición en la vidriera, pero prohibir probar el que se entrega en el mostrador."
    },
    {
      "label": "Vedar reseñas y comparativas",
      "tone": "verde",
      "status": "Candado 3 · Silencio comercial",
      "heading": "Sin comparativas honestas no hay elección libre",
      "summary": "Prohibir «probar o reseñar» herramientas en instituciones educativas o profesionales anula la competencia sana y la mejora continua.",
      "doList": [
        "Incluir cláusulas de libertad de evaluación en toda compra pública o escolar de software.",
        "Priorizar herramientas que publiquen evaluaciones externas verificables."
      ],
      "avoidList": [
        "Firmar licencias institucionales que censuren críticas técnicas fundamentadas.",
        "Guiarse únicamente por demostraciones comerciales preparadas por el vendedor."
      ],
      "metaphor": "Como contratar un servicio de comedor escolar donde esté prohibido probar la comida antes de opinar."
    }
  ]
}
```

## [humanistic] Medir en libertad es cuidar a quienes confían en la tecnología

La transparencia no es una traba para la innovación: es su red de seguridad. Cuando docentes, universidades, médicos o asociaciones de consumidores no pueden probar una herramienta ni contar dónde falla, el costo de los errores termina recayendo siempre sobre el eslabón más débil: quien recibe una respuesta equivocada o una decisión injusta.

Defender el derecho a evaluar e investigar en voz alta significa cuidar que la tecnología sirva al bien común y no quede blindada detrás de contratos escritos para evitar preguntas incómodas.

## [transparency] Referencia verificada y transparencia

- **Nota elaborada con asistencia de Inteligencia Artificial.**
- **Imagen ilustrativa generada con Nano Banana Pro en Antigravity.**
- **Cita completa:** Lynch, S. (2026, 8 de diciembre). *Benchmarking Is Central to AI. But You Might Be Sued for It*. Stanford Institute for Human-Centered Artificial Intelligence (HAI). Disponible en [Stanford HAI](https://hai.stanford.edu/news/benchmarking-is-central-to-ai-but-you-might-be-sued-for-it).

## [elevenlabs] Guion de Podcast / Voz para ElevenLabs (~2 minutos)

[tono cálido, cercano y claro, ritmo pausado]

Hola, soy Profe Vale. [pausa 0.6s] Pensá por un segundo en algo cotidiano: cuando comprás una heladera o un auto, ¿aceptarías una cláusula que prohíba que un técnico independiente pruebe si enfría o si frena bien? Seguramente dirías que no.

[pausa 0.7s] Sin embargo, un informe difundido en diciembre de 2026 advierte que eso mismo está ocurriendo en el mundo de la inteligencia artificial. [pausa 0.5s] Cada vez más contratos y términos de uso incluyen lo que llaman «cláusulas mordaza de evaluación»: reglas en letra chica que prohíben probar, comparar o verificar si un sistema o una base de datos funciona con exactitud.

[pausa 0.7s] El informe cuenta casos concretos muy llamativos. [pausa 0.5s] Por ejemplo, un proveedor exigió retirar un estudio científico que auditaba datos públicos inmobiliarios porque la licencia prohibía «evaluar o verificar» su exactitud. [pausa 0.5s] También aparecieron límites para capturar pruebas desde la pantalla común de chat que usa cualquier persona, y hasta intentos de prohibir «probar o reseñar» software jurídico en ámbitos profesionales.

[pausa 0.7s] Ante tantos obstáculos, investigadores empezaron a reunir cerca de cien mil documentos de términos de servicio para saber qué tan común es esta práctica. [pausa 0.6s] La enseñanza para nosotros como ciudadanos y docentes es clarísima: la transparencia real necesita evaluadores independientes que puedan preguntar, medir y avisar cuando algo falla. [pausa 0.6s] Tenés el detalle completo y una guía de tres puntos en profevale punto com punto ar, barra artículos. Te espero allá.

## [reel] Guion de Social Reel (45 segundos · Instagram / Facebook / YouTube Shorts)

- **Gancho (0–3 s):** "¿Sabías que algunas empresas de IA prohíben por contrato probar si sus sistemas funcionan bien?"
- **Dirección visual / B-roll:**
  - **0–3 s:** Profe Vale a cámara sosteniendo una lupa sobre un contrato impreso con sello simbólico.
  - **3–18 s:** Fotografía editorial 35 mm de la balanza analógica de latón y carpeta sellada con lacre rojo en taller de metrología.
  - **18–34 s:** Placa limpia en colores ProfeVale con los 3 candados: `Prohibir verificar datos`, `Bloquear pruebas de pantalla`, `Vedar reseñas independientes` + cifra `~100.000 términos analizados`.
  - **34–45 s:** Profe Vale cerrando a cámara con llamado a exigir transparencia.
- **Textos en pantalla (overlays):**
  - `0–3 s`: **Cláusulas mordaza en la IA**
  - `7–17 s`: **Prohibido medir, comparar o reseñar**
  - `18–33 s`: **~100.000 contratos bajo análisis**
  - `35–45 s`: **Evaluar es cuidar derechos · profevale.com.ar/articulos**
- **Guion hablado (45 segundos):**
  "¿Comprarías un auto si el contrato prohibiera llevarlo al mecánico para probar los frenos? Un informe de diciembre de 2026 alerta sobre el avance de las «cláusulas mordaza» en licencias de inteligencia artificial y bases de datos. Documenta casos donde se exigió retirar estudios científicos por «evaluar o verificar» datos, y contratos que intentaron prohibir «probar o reseñar» herramientas digitales. Frente a esto, investigadores ya recopilaron cerca de cien mil documentos de términos de uso para medir el fenómeno. Sin pruebas independientes, solo escuchamos propaganda. Conocé tus derechos en profevale punto com punto ar."
