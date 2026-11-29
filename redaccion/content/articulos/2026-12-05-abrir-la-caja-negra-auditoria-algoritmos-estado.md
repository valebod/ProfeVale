---
article_id: "ART-020"
status: "draft"
title: "Abrir la caja negra: cómo se audita un algoritmo antes de que afecte derechos en el Estado"
slug: "abrir-la-caja-negra-auditoria-algoritmos-estado"
date: "2026-12-05"
category: "sesgos-y-derechos"
tags: ["auditoría algorítmica", "transparencia", "Estado", "derechos digitales", "Ada Lovelace Institute"]
read_time: "3 min"
summary: "El informe Examining the Black Box del Ada Lovelace Institute y DataKind UK ordena las cuatro herramientas clave para inspeccionar sistemas algorítmicos antes y después de usarlos, evitando que la ética quede solo en promesas."
source_url: "https://www.adalovelaceinstitute.org/report/examining-the-black-box-tools-for-assessing-algorithmic-systems/"
source_doi: "watchdog:adalovelace-examining-black-box-2020"
source_title: "Examining the Black Box: Tools for Assessing Algorithmic Systems"
source_citation: "Ada Lovelace Institute & DataKind UK. (2020). Examining the Black Box: Tools for Assessing Algorithmic Systems. Londres: Ada Lovelace Institute."
image: "img/abrir-la-caja-negra-auditoria-algoritmos-estado.jpg"
image_alt: "Ilustración artesanal en plastilina de un puente de piedra y madera sobre un arroyo donde dos inspectoras adultas revisan planos en papel y prueban las bases con lupa antes de levantar la barrera para que crucen los vecinos."
has_widget: true
nano_banana_style: "soft-claymation"
nano_banana_prompt: "Handcrafted soft claymation stop-motion diorama in warm daylight. Two thoughtful middle-aged clay inspectors wearing deep blue and olive green jackets carefully examine paper blueprints and check the sturdy arches of a charming wooden-and-stone neighborhood footbridge with a small magnifying glass, while a wooden safety barrier gently holds back a few smiling clay pedestrians until inspection is complete. Tactile plasticine textures, warm paper cream (#FAF7F2), deep ocean blue (#005388), warm orange (#EE6E0B), and olive green (#75A90F). No text, no numbers, no futuristic glowing circuits."
---

## [hook] ¿Cruzarías un puente nuevo si nadie hizo la inspección técnica antes de abrirlo?

Cuando se construye un puente en una ruta o se habilita un ascensor en un edificio, nadie se conforma con que la empresa constructora diga «confiá en nosotros, quedó bárbaro». Antes de que pase la primera familia, ingenieros independientes revisan los planos, prueban cuánto peso soporta la estructura y, una vez en marcha, vuelven a inspeccionarlo periódicamente para detectar grietas a tiempo.

Con los algoritmos que deciden becas, asignan prioridades médicas, filtran ayudas sociales o evalúan créditos suele pasar lo contrario: primero se ponen en funcionamiento como una «caja negra» cerrada y recién cuando aparece un escándalo alguien pregunta cómo tomaban sus decisiones. Para ordenar ese terreno y evitar que la palabra «auditoría» se vacíe de sentido, el **Ada Lovelace Institute** y **DataKind UK** publicaron un mapa fundamental que vale la pena conocer en lenguaje claro.

## [breakdown] Qué propone el informe «Examining the Black Box», en palabras simples

Publicado en abril de 2020 por el **Ada Lovelace Institute** junto a **DataKind UK**, el informe *Examining the Black Box: Tools for Assessing Algorithmic Systems* detectó un problema muy concreto: gobiernos, empresas e investigadores usaban términos como «auditoría» o «evaluación de impacto» como si fueran sinónimos. Esa confusión terminológica no es un detalle académico; cuando todo se llama igual, una revisión superficial interna puede disfrazarse de control independiente.

Para devolver claridad, el informe ordena el campo en **dos grandes familias** que agrupan **cuatro herramientas distintas**, cada una con un momento y un propósito propio:

La primera familia son las **auditorías algorítmicas**, enfocadas en examinar el sistema y sus resultados concretos. Dentro de ellas se distinguen las **auditorías de sesgo**, que son pruebas focalizadas para detectar si un algoritmo discrimina de manera injusta según género, origen, edad o situación socioeconómica; y las **inspecciones regulatorias**, mucho más amplias, realizadas por organismos públicos de control para verificar si el sistema cumple con las leyes, las normas de privacidad y los derechos vigentes.

La segunda familia son las **evaluaciones de impacto algorítmico**, que miran más allá del código y preguntan cómo afecta el sistema a la vida de la comunidad. Aquí aparecen las **evaluaciones de riesgo previas** (*ex-ante*), que se hacen antes de lanzar la herramienta para anticipar posibles daños y corregir el diseño —como revisar los planos del puente antes de abrir el tránsito—, y las **evaluaciones de impacto posteriores** (*ex-post*), que analizan qué pasó realmente con las personas una vez que el sistema ya está funcionando en la calle.

El informe deja tres advertencias muy actuales: los chequeos voluntarios de las propias empresas no alcanzan; los organismos reguladores necesitan facultades legales reales y capacidad técnica para inspeccionar sistemas; y las evaluaciones posteriores sobre el impacto social real son todavía las menos maduras, por lo que requieren colaboración abierta y transparencia sobre los errores detectados.

## [widget] Las 4 llaves para abrir la caja negra de un algoritmo

```json
{
  "type": "interactive-matrix",
  "title": "Cómo se evalúa un sistema algorítmico según el Ada Lovelace Institute y DataKind UK",
  "subtitle": "Explorá las cuatro herramientas del informe Examining the Black Box para distinguir qué controla cada una y en qué momento.",
  "controlsLabel": "Elegí un tipo de evaluación",
  "sourceNote": "Ada Lovelace Institute & DataKind UK · Examining the Black Box (abril 2020)",
  "items": [
    {
      "label": "Auditoría de sesgo",
      "tone": "naranja",
      "status": "Auditoría técnica focalizada · Busca trato injusto",
      "heading": "Probar si el sistema discrimina a ciertos grupos",
      "summary": "Examina entradas y salidas del algoritmo con pruebas específicas para comprobar si arroja errores más graves o decisiones desfavorables contra determinados sectores de la población.",
      "doList": [
        "Exigir pruebas desagregadas por edad, género y contexto antes de aceptar resultados automáticos.",
        "Publicar márgenes de error en lenguaje comprensible para el público."
      ],
      "avoidList": [
        "Creer que un sistema es neutral solo porque usa matemática.",
        "Confundir una prueba puntual de sesgo con una habilitación integral."
      ],
      "metaphor": "Como controlar si una balanza de almacén pesa igual para todos los vecinos o marca distinto según quién compra."
    },
    {
      "label": "Inspección regulatoria",
      "tone": "azul",
      "status": "Control estatal independiente · Cumplimiento legal",
      "heading": "Verificar con poder legal que se respeten las normas",
      "summary": "Es una revisión integral conducida por un organismo regulador o auditor oficial con autoridad para acceder a documentación, procesos internos y resultados del sistema.",
      "doList": [
        "Dotar a las agencias públicas de presupuesto y equipos técnicos independientes.",
        "Garantizar acceso efectivo a políticas y funcionamiento real, no solo a folletos."
      ],
      "avoidList": [
        "Dejar que la misma empresa que vende el algoritmo se ponga su propia nota."
      ],
      "metaphor": "Como una inspección municipal de seguridad e higiene: la hace un organismo público, no el dueño del local."
    },
    {
      "label": "Riesgo previo (ex-ante)",
      "tone": "celeste",
      "status": "Evaluación de impacto · Antes de ponerlo en marcha",
      "heading": "Anticipar daños sociales antes de afectar a las personas",
      "summary": "Analiza durante el diseño y antes del despliegue qué derechos podrían verse vulnerados, quiénes quedarían excluidos y qué salvaguardas humanas hacen falta.",
      "doList": [
        "Consultar a las comunidades y trabajadores afectados antes de implementar la herramienta.",
        "Contemplar la opción de no usar un algoritmo si los riesgos superan los beneficios."
      ],
      "avoidList": [
        "Lanzar un sistema estatal en «modo prueba» sobre ciudadanos vulnerables sin aviso."
      ],
      "metaphor": "Como la prueba de carga de un puente antes de levantar la barrera y dejar pasar autos y peatones."
    },
    {
      "label": "Impacto posterior (ex-post)",
      "tone": "verde",
      "status": "Evaluación de impacto · Con el sistema ya en uso",
      "heading": "Medir qué pasó en la vida real una vez desplegado",
      "summary": "Evalúa en terreno si las previsiones se cumplieron, si surgieron efectos imprevistos en la ciudadanía y si las correcciones aplicadas realmente funcionaron.",
      "doList": [
        "Mantener monitoreo continuo y canales abiertos de reclamo ciudadano.",
        "Compartir aprendizajes y fallas detectadas para mejorar futuros controles."
      ],
      "avoidList": [
        "Hacer una revisión inicial y olvidarse del algoritmo durante años mientras cambia la realidad."
      ],
      "metaphor": "Como los controles periódicos del puente después de lluvias y tránsito pesado para reparar cualquier fisura."
    }
  ]
}
```

## [humanistic] Pedir cuentas es cuidar la democracia

Cuando una decisión estatal o institucional afecta la salud, la educación o el sustento de una familia, el derecho a entender *por qué* se tomó esa decisión es inseparable de la dignidad humana. Ningún ciudadano debería recibir un «el sistema dijo que no» como respuesta definitiva.

Abrir la caja negra no significa que todos tengamos que estudiar programación. Significa construir instituciones sólidas que revisen los puentes digitales antes y después de habilitarlos, con palabras claras y responsabilidades visibles. En democracia, la confianza nunca se impone por decreto ni por prestigio tecnológico: se gana rindiendo cuentas frente a las personas.

## [transparency] Referencia verificada y transparencia

- **Nota elaborada con asistencia de Inteligencia Artificial.**
- **Imagen ilustrativa generada con Nano Banana Pro en Antigravity.**
- **Cita completa:** Ada Lovelace Institute & DataKind UK. (2020). *Examining the Black Box: Tools for Assessing Algorithmic Systems*. Londres: Ada Lovelace Institute. Disponible en [Ada Lovelace Institute — Examining the Black Box](https://www.adalovelaceinstitute.org/report/examining-the-black-box-tools-for-assessing-algorithmic-systems/).

## [elevenlabs] Guion de Podcast / Voz para ElevenLabs (~2 minutos)

[tono cálido, didáctico y sereno, como explicando un tema complejo en una charla con café]

Hola, soy Profe Vale. [pausa 0.6s] Pensá un segundo en un puente nuevo sobre un río. [pausa 0.5s] Antes de abrirlo al tránsito, nadie se conforma con que la constructora diga «quedó bárbaro, pasen tranquilos». [pausa 0.6s] Se revisan los planos, se hacen pruebas de carga independientes y después se lo controla periódicamente para detectar cualquier grieta.

[pausa 0.8s] Con los algoritmos que ayudan a decidir becas, trámites o beneficios en el Estado debería pasar lo mismo. [pausa 0.6s] Por eso, en dos mil veinte, el Instituto Ada Lovelace —pronunciado "Éida Lávleis"— y la organización DataKind (pronunciado "Deita-Kaind") del Reino Unido publicaron un informe clave llamado *Examining the Black Box*, es decir, examinando la caja negra.

[pausa 0.7s] Su punto de partida es muy simple: muchas veces se habla de «auditar un algoritmo» metiendo todo en la misma bolsa, y así una revisión interna liviana parece un control serio. [pausa 0.7s] El informe propone ordenar el mapa en cuatro herramientas claras.

[pausa 0.6s] Primero, las auditorías de sesgo, que prueban si el sistema discrimina a ciertos grupos. [pausa 0.5s] Segundo, las inspecciones regulatorias, hechas por organismos públicos con autoridad legal real. [pausa 0.6s] Tercero, las evaluaciones de riesgo previas, antes de encender el sistema, para anticipar daños. [pausa 0.5s] Y cuarto, las evaluaciones de impacto posteriores, que miran qué pasó de verdad con la gente una vez que la herramienta está en uso.

[pausa 0.8s] No hace falta ser programador para defender este principio: ninguna institución debería respondernos «el sistema lo decidió así» sin rendir cuentas. [pausa 0.6s] Si querés recorrer las cuatro llaves en una guía interactiva, te espero en profevale punto com punto ar, barra artículos. [pausa 0.5s] Hasta el próximo encuentro.

## [reel] Guion de Social Reel (45 segundos · Instagram / Facebook / YouTube Shorts)

- **Gancho (0–3 s):** "¿Cruzarías un puente que nunca pasó una inspección técnica?"
- **Dirección visual / B-roll:**
  - **0–3 s:** Plano medio de Profe Vale mirando a cámara con gesto amable y firme en escritorio cálido.
  - **3–18 s:** B-roll luminoso de un puente peatonal o vehicular con gente cruzando tranquila; transición a cuatro tarjetas simples sobre fondo crema `#FAF7F2` en azul `#005388`, naranja `#EE6E0B`, celeste `#23AEDD` y verde `#75A90F`.
  - **18–33 s:** Aparición progresiva de las 4 herramientas: `1. Auditoría de sesgo`, `2. Inspección regulatoria`, `3. Riesgo previo`, `4. Impacto real después`.
  - **33–45 s:** Vuelta a Profe Vale cerrando con invitación a leer la guía y compartir en comentarios.
- **Textos en pantalla (overlays):**
  - `0–3 s`: **¿Un algoritmo sin inspección técnica?**
  - `8–20 s`: **4 controles reales: Sesgo · Ley · Antes · Después** *(Ada Lovelace Institute)*
  - `21–33 s`: **La ética voluntaria de empresas no alcanza**
  - `35–45 s`: **Abrir la caja negra es cuidar derechos · profevale.com.ar/articulos**
- **Guion hablado (45 segundos):**
  "¿Cruzarías un puente que nunca pasó una inspección técnica? Seguro que no. Pero muchos algoritmos que influyen en trámites, becas o servicios públicos se usan como cajas negras sin revisión independiente. El Instituto Ada Lovelace y DataKind explicaron en su informe cómo ordenar estos controles en cuatro pasos claros: auditorías de sesgo para detectar discriminación, inspecciones regulatorias con poder legal, evaluaciones de riesgo antes de lanzar el sistema y evaluaciones de impacto real después de ponerlo en marcha. Porque en democracia nadie debería conformarse con un «el sistema dijo que no». Leé la guía completa en profevale punto com punto ar."
