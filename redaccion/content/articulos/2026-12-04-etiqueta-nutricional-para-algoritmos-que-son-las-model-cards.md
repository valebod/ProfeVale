---
article_id: "ART-016"
status: "draft"
title: "Etiqueta nutricional para algoritmos: qué son las 'Model Cards' y por qué deberíamos exigirlas"
slug: "etiqueta-nutricional-para-algoritmos-que-son-las-model-cards"
date: "2026-12-04"
category: "sesgos-y-derechos"
tags: ["Model Cards", "transparencia", "derechos digitales", "sesgos", "ACM FAccT"]
read_time: "3 min"
summary: "Así como revisamos los rótulos nutricionales antes de llevar un alimento a casa, el paper fundacional de Margaret Mitchell, Timnit Gebru y colegas (ACM FAT* 2019) propuso las 'Model Cards' para informar en lenguaje claro cómo rinde y dónde falla cada sistema de IA."
source_url: "https://dl.acm.org/doi/10.1145/3287560.3287596"
source_doi: "10.1145/3287560.3287596"
source_title: "Model Cards for Model Reporting"
source_citation: "Mitchell, M., Wu, S., Zaldivar, A., Barnes, P., Vasserman, L., Hutchinson, B., Spitzer, E., Raji, I. D., & Gebru, T. (2019). Model Cards for Model Reporting. Proceedings of the Conference on Fairness, Accountability, and Transparency (FAT* '19), 220–229. DOI: 10.1145/3287560.3287596."
image: "img/etiqueta-nutricional-para-algoritmos-que-son-las-model-cards.jpg"
image_alt: "Ilustración artesanal en plastilina de una góndola cálida de almacén de barrio donde una persona adulta sostiene con una lupa una tarjeta informativa clara y colorida adherida a una caja de madera con pequeños engranajes, comparándola con un rótulo de alimentos."
has_widget: true
nano_banana_style: "soft-claymation"
nano_banana_prompt: "Handcrafted soft claymation stop-motion diorama of a warm neighborhood grocery counter. A friendly middle-aged clay shopper holds a small brass magnifying glass to inspect a clean, structured paper card attached to a handcrafted wooden-and-glass box containing tiny geometric gears, right next to jars of pantry staples with clear nutritional tags. Warm sunlit studio light, palette of warm paper cream (#FAF7F2), deep ocean blue (#005388), muted orange (#EE6E0B), and olive green (#75A90F). No readable text, no letters, no numbers, no watermarks."
---

## [hook] Si no comprás comida sin mirar la etiqueta, ¿por qué aceptaríamos algoritmos sin ficha técnica?

Cuando vas al supermercado y agarrás un paquete de galletitas o una caja de leche, hacés un gesto casi automático: lo das vuelta para mirar la tabla nutricional, la fecha de vencimiento y los octógonos negros. No necesitás ser ingeniero en alimentos para entender si tiene exceso de azúcar, si contiene gluten o para quién no está recomendado. Esa etiqueta sencilla te devuelve el poder de decidir qué entra en tu casa.

Con la inteligencia artificial, durante años pasó exactamente lo contrario: escuelas, hospitales, bancos y usuarios recibían programas cerrados sin ningún prospecto claro sobre cómo habían sido probados ni en qué casos fallaban. En 2019, un grupo de investigadoras e investigadores propuso una herramienta tan práctica como transformadora: las **Model Cards** o tarjetas de modelo.

## [breakdown] Qué proponen las “Model Cards” de ACM FAT* 2019, en palabras simples

En el artículo *Model Cards for Model Reporting*, presentado en la conferencia **ACM FAT\* 2019** (hoy **ACM FAccT**), **Margaret Mitchell, Simone Wu, Andrew Zaldivar, Parker Barnes, Lucy Vasserman, Ben Hutchinson, Elena Spitzer, Inioluwa Deborah Raji y Timnit Gebru** plantearon una solución concreta a la falta de transparencia en el aprendizaje automático: que todo modelo entrenado salga al mundo acompañado de una **ficha breve y estandarizada**.

¿Qué debería incluir esa “etiqueta nutricional” para algoritmos? El estudio propone **nueve bloques claros**:

1. **Detalles básicos del modelo:** quién lo creó, qué versión es, qué fecha tiene y bajo qué licencia se comparte.
2. **Uso previsto y usos contraindicados:** para qué tareas sirve y —igual de importante— en qué contextos **no debe usarse** (como un medicamento que aclara sus contraindicaciones).
3. **Factores relevantes:** características demográficas, culturales o técnicas que pueden alterar su funcionamiento, como edad, género, tono de piel o calidad de la cámara.
4. **Métricas elegidas:** cómo se midió su desempeño y por qué se eligieron esas medidas.
5. **Datos de evaluación** y **6. Datos de entrenamiento:** de dónde salieron los ejemplos usados para enseñar y para poner a prueba al sistema.
7. **Análisis cuantitativos desagregados:** este es uno de los mayores aportes del paper. Un promedio general —por ejemplo, “90 % de aciertos”— puede esconder errores graves contra un grupo específico. Por eso las autoras proponen mostrar el rendimiento por separado y de manera **interseccional** (cruzando, por ejemplo, edad y género, o tono de piel y género).
8. **Consideraciones éticas:** posibles daños, riesgos de privacidad y estrategias de mitigación.
9. **Advertencias y recomendaciones:** límites conocidos, puntos ciegos y cuidados para su uso responsable.

Para demostrar que no era una utopía académica, el equipo construyó dos tarjetas reales como prueba: una para un sistema de visión por computadora que detecta rostros sonrientes y otra para un modelo de lenguaje que identifica comentarios tóxicos. La gran virtud de las **Model Cards** es que democratizan la información: permiten que docentes, periodistas, pacientes, familias y organismos públicos sepan qué tienen enfrente antes de confiar una decisión importante a un programa.

## [widget] Cómo leer la “etiqueta nutricional” de una inteligencia artificial

```json
{
  "type": "interactive-matrix",
  "title": "Qué deberíamos buscar en una Model Card antes de confiar en un sistema de IA",
  "subtitle": "Basado en el marco de 9 secciones propuesto por Mitchell, Gebru y colegas (ACM FAT* 2019).",
  "controlsLabel": "Seleccioná un bloque de la ficha",
  "sourceNote": "Mitchell, Wu, Zaldivar, Raji, Gebru et al. · ACM FAT* (2019)",
  "items": [
    {
      "label": "Usos y límites",
      "tone": "azul",
      "status": "Sección clave · Uso previsto y contraindicaciones",
      "heading": "Saber para qué sirve —y para qué NO sirve— la herramienta",
      "summary": "Una buena ficha declara tanto los escenarios recomendados como los usos fuera de alcance que pueden causar daño.",
      "doList": [
        "Verificar si una app educativa o médica fue pensada realmente para el contexto en que se va a aplicar.",
        "Desconfiar de soluciones que prometen servir para todo sin detallar limitaciones."
      ],
      "avoidList": [
        "Reutilizar un sistema diseñado para entretenimiento o pruebas en decisiones escolares, laborales o de salud."
      ],
      "metaphor": "Un prospecto serio no solo dice qué alivia un remedio: avisa con letras claras quién no debe tomarlo."
    },
    {
      "label": "Más allá del promedio",
      "tone": "naranja",
      "status": "Aporte central · Evaluación desagregada e interseccional",
      "heading": "Un buen promedio general puede ocultar injusticias locales",
      "summary": "El estudio muestra que medir el desempeño por grupos y cruces de variables (como edad y género) revela errores que la cifra global esconde.",
      "doList": [
        "Preguntar con qué poblaciones, idiomas o acentos fue probado el sistema antes de adoptarlo.",
        "Exigir resultados separados cuando el programa afecta a personas diversas."
      ],
      "avoidList": [
        "Quedarse tranquilo con un porcentaje general de precisión sin saber a quién le falla más seguido."
      ],
      "metaphor": "Si un aula promedia siete puntos porque la mitad sacó diez y la otra mitad sacó cuatro, el promedio oculta a quienes necesitan ayuda."
    },
    {
      "label": "Ética y cuidados",
      "tone": "verde",
      "status": "Responsabilidad pública · Advertencias y mitigación",
      "heading": "La transparencia habilita la conversación ciudadana",
      "summary": "Documentar riesgos de privacidad, sesgos posibles y puntos ciegos permite que personas no técnicas opinen y decidan con criterio.",
      "doList": [
        "Pedir documentación clara a proveedores que ofrecen herramientas de IA a escuelas, municipios o comercios.",
        "Usar estas fichas como material pedagógico para enseñar pensamiento crítico digital."
      ],
      "avoidList": [
        "Tratar la documentación ética como un trámite interno que el público nunca puede leer."
      ],
      "metaphor": "Poner el rótulo nutricional en el frente del paquete para que cualquiera pueda elegir con libertad."
    }
  ]
}
```

## [humanistic] Nombrar los límites es la primera forma de cuidado

En la vida cotidiana, la confianza verdadera nunca nace de la perfección fingida, sino de la honestidad. Confiamos en el médico que explica con claridad los riesgos de un tratamiento, en el albañil que avisa qué pared necesita refuerzo y en la maestra que señala con cariño dónde todavía falta practicar. Ocultar las fallas de un sistema detrás de palabras difíciles no nos protege: nos deja indefensos.

Las **Model Cards** encarnan una idea profundamente humanista de la tecnología: las herramientas que influyen en nuestra salud, nuestra educación o nuestra vida cívica deben rendir cuentas en un lenguaje comprensible para todos. Exigir etiquetas claras para los algoritmos no es desconfianza caprichosa; es ejercer nuestro derecho cotidiano a elegir con ojos abiertos.

## [transparency] Referencia verificada y transparencia

- **Nota elaborada con asistencia de Inteligencia Artificial.**
- **Imagen ilustrativa generada con Nano Banana Pro en Antigravity.**
- **Cita completa:** Mitchell, M., Wu, S., Zaldivar, A., Barnes, P., Vasserman, L., Hutchinson, B., Spitzer, E., Raji, I. D., & Gebru, T. (2019). *Model Cards for Model Reporting*. En *Proceedings of the Conference on Fairness, Accountability, and Transparency (FAT\* '19)*, pp. 220–229. Disponible en [ACM Digital Library — DOI 10.1145/3287560.3287596](https://dl.acm.org/doi/10.1145/3287560.3287596).

## [elevenlabs] Guion de Podcast / Voz para ElevenLabs (~2 minutos)

[tono cercano, didáctico y claro, ritmo sereno]

Hola, soy Profe Vale. [pausa 0.6s] Cuando vas al supermercado y agarrás un producto de la góndola, seguramente lo das vuelta para mirar la etiqueta nutricional o los octógonos negros. [pausa 0.5s] No hace falta ser químico para saber qué estás llevando a tu mesa. [pausa 0.7s] Ahora preguntate: ¿por qué usamos sistemas de inteligencia artificial todos los días sin una etiqueta parecida?

[pausa 0.8s] Justamente de eso trata un estudio muy influyente de dos mil diecinueve llamado *Model Cards for Model Reporting* (pronunciado "Módel Cards for Módel Ripórting"), presentado en la conferencia ACM FAT* (pronunciado "A-C-M Fat Star") por Margaret Mitchell, Timnit Gebru, Deborah Raji y seis colegas más.

[pausa 0.8s] Su propuesta es simple y poderosa: que cada modelo de inteligencia artificial venga acompañado de una ficha breve de nueve puntos, como un prospecto claro. [pausa 0.6s] Allí debería figurar quién lo creó, para qué sirve y, sobre todo, para qué está contraindicado; con qué datos se entrenó; qué riesgos éticos tiene; y algo fundamental: cómo rinde por separado en distintos grupos de personas.

[pausa 0.8s] Porque un promedio general puede engañarnos. [pausa 0.5s] Si un programa acierta nueve de cada diez veces en promedio, pero falla seguido con adultos mayores o con ciertos acentos, la cifra global esconde una injusticia. [pausa 0.7s] Por eso el equipo demostró estas tarjetas en dos ejemplos concretos: un detector de rostros sonrientes y un filtro de comentarios tóxicos.

[pausa 0.8s] Nombrar los límites con honestidad es la primera forma de cuidado. [pausa 0.6s] Exigir estas etiquetas claras nos devuelve criterio y libertad. [pausa 0.6s] Si querés ver los bloques completos y explorar la guía interactiva, te espero en profevale punto com punto ar, barra artículos. [pausa 0.5s] Hasta la próxima.

## [reel] Guion de Social Reel (45 segundos · Instagram / Facebook / YouTube Shorts)

- **Gancho (0–3 s):** "¿Aceptarías comprar comida sin etiqueta? Entonces, ¿por qué usamos algoritmos sin ficha técnica?"
- **Dirección visual / B-roll:**
  - **0–3 s:** Plano cerrado de Profe Vale girando un envase de almacén para leer la etiqueta nutricional y mirando a cámara con gesto amable.
  - **3–18 s:** Ilustración en plastilina de la persona con lupa revisando una tarjeta clara junto a una caja de engranajes en el mostrador del almacén.
  - **18–32 s:** Corte a Profe Vale marcando en pantalla tres bloques de una Model Card: "Usos contraindicados", "Rendimiento por grupos", "Riesgos y límites".
  - **32–45 s:** Placa en crema `#FAF7F2` y azul `#005388` citando Mitchell, Gebru et al. (ACM FAT* 2019) y `profevale.com.ar/articulos`.
- **Textos en pantalla (overlays):**
  - `0–3 s`: **Etiqueta nutricional para algoritmos**
  - `8–18 s`: **Model Cards: la ficha técnica de la IA** *(Mitchell, Gebru et al. · FAT* 2019)*
  - `20–32 s`: **1. Para qué NO sirve · 2. Dónde falla por grupo · 3. Límites claros**
  - `35–45 s`: **Transparencia para decidir mejor · profevale.com.ar/articulos**
- **Guion hablado (45 segundos):**
  "¿Aceptarías comprar comida sin etiqueta? Entonces, ¿por qué usamos algoritmos sin ficha técnica? En dos mil diecinueve, Margaret Mitchell, Timnit Gebru y su equipo presentaron en ACM FAT* una idea brillante: las Model Cards. Son fichas breves de nueve puntos que funcionan como un rótulo nutricional para cada inteligencia artificial: explican quién la hizo, en qué casos está contraindicada, qué riesgos tiene y cómo rinde en distintos grupos de personas, más allá del promedio general. Nombrar los límites es la base de la confianza. Descubrí cómo leerlas en profevale punto com punto ar."
