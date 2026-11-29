---
article_id: "ART-017"
status: "draft"
title: "Si la harina está vencida, el pan sale mal: por qué importan las 'hojas de datos' en la IA"
slug: "si-la-harina-esta-vencida-hojas-de-datos-en-la-ia"
date: "2026-12-04"
category: "sesgos-y-derechos"
tags: ["hojas de datos", "Datasheets for Datasets", "calidad de datos", "sesgos", "arXiv"]
read_time: "3 min"
summary: "El trabajo fundacional 'Datasheets for Datasets' de Timnit Gebru, Kate Crawford y colegas explica por qué todo conjunto de datos que entrena una IA necesita una ficha de origen, consentimiento y cuidados —como los ingredientes antes de amasar el pan."
source_url: "https://arxiv.org/abs/1803.09010"
source_doi: "arXiv:1803.09010"
source_title: "Datasheets for Datasets"
source_citation: "Gebru, T., Morgenstern, J., Vecchione, B., Vaughan, J. W., Wallach, H., Daumé III, H., & Crawford, K. (2018). Datasheets for Datasets. arXiv:1803.09010 (publicado luego en Communications of the ACM, 64(12), 86–92, 2021)."
image: "img/si-la-harina-esta-vencida-hojas-de-datos-en-la-ia.jpg"
image_alt: "Fotografía editorial en 35mm de una cocina casera bañada por luz natural de mañana, donde una mujer y un hombre adultos revisan con atención la etiqueta de un frasco de harina y un cuaderno de recetas abierto sobre una mesada de madera antes de amasar pan."
has_widget: true
nano_banana_style: "editorial-35mm"
nano_banana_prompt: "Editorial 35mm photograph shot on Kodak Portra 400, soft warm morning window light in a real Argentine home kitchen. Two middle-aged adults stand at a wooden kitchen counter thoughtfully checking the label on a paper bag of flour and a handwritten recipe notebook before kneading bread dough, surrounded by ceramic bowls and linen cloth. Natural film grain, shallow depth of field, warm cream, deep ocean blue, and muted terracotta tones. No glowing screens, no futuristic elements, no text."
---

## [hook] Por más moderno que sea el horno, con ingredientes vencidos no sale un buen pan

Cualquiera que haya amasado pan casero o cocinado para la familia conoce una regla elemental: podés tener el horno más caro del mercado, pero si la harina está húmeda, vencida o mal guardada, el pan no va a levantar bien. El secreto rara vez está solo en el aparato; casi siempre empieza en la calidad, la frescura y el origen de los ingredientes.

En el mundo de la inteligencia artificial ocurre exactamente lo mismo. Solemos hablar de algoritmos sofisticados como si fueran fórmulas mágicas, pero un sistema de IA aprende de millones de ejemplos previos —fotos, historias clínicas, sentencias, textos o voces— llamados **conjuntos de datos** (*datasets*). Si esos datos arrastran errores, faltan sectores de la población o se juntaron sin permiso, la máquina termina reproduciendo esas fallas a toda velocidad.

## [breakdown] Qué propone el paper “Datasheets for Datasets”, en palabras simples

En 2018, las investigadoras e investigadores **Timnit Gebru, Jamie Morgenstern, Briana Vecchione, Jennifer Wortman Vaughan, Hanna Wallach, Hal Daumé III y Kate Crawford** publicaron en **arXiv** el trabajo fundacional *Datasheets for Datasets* (difundido luego en la revista *Communications of the ACM* en 2021). Su punto de partida era tan sencillo como urgente: en la industria electrónica, hasta el componente más pequeño trae una **hoja técnica** (*datasheet*) que detalla cómo fue probado, qué voltaje soporta y en qué condiciones falla; en cambio, en la inteligencia artificial los conjuntos de datos se compartían y reutilizaban a ciegas, incluso en áreas sensibles como salud, justicia o empleo.

Para corregir ese vacío, el equipo propuso que **cada conjunto de datos venga acompañado de una hoja de datos estandarizada**, armada a partir de preguntas claras sobre **siete momentos de su ciclo de vida**:

1. **Motivación:** ¿para qué se creó esa base de datos y quién financió el trabajo?
2. **Composición:** ¿qué representan los registros (personas, documentos, imágenes), cuántos son y si incluyen información personal sensible?
3. **Proceso de recolección:** ¿cómo se obtuvieron los datos —fueron recolectados directamente o raspados de internet— y hubo **consentimiento informado** cuando involucraban personas?
4. **Preprocesamiento, limpieza y etiquetado:** ¿qué se borró, modificó o clasificó, y quién hizo ese trabajo?
5. **Usos:** ¿para qué tareas conviene usar esos datos y para cuáles **no deberían utilizarse** por sus límites técnicos o éticos?
6. **Distribución:** ¿quién tiene acceso, bajo qué licencias y con qué restricciones legales?
7. **Mantenimiento:** ¿quién actualiza la base, corrige errores y recibe avisos si aparecen problemas?

El hallazgo de fondo del estudio es cultural antes que informático: los datos **nunca son neutros ni caen del cielo**. Cada archivo refleja decisiones humanas sobre a quién se incluye, a quién se deja afuera y qué se considera importante. Obligar a responder estas preguntas antes de publicar un conjunto de datos evita que las fallas salten recién cuando una persona ya fue perjudicada, y además construye un puente de responsabilidad entre quienes arman los datos y quienes luego entrenan sistemas con ellos.

## [widget] Las preguntas que debería responder cualquier base de datos de IA

```json
{
  "type": "interactive-matrix",
  "title": "Cómo se cuida la 'cocina de los datos' según Gebru, Crawford y colegas (2018)",
  "subtitle": "Recorré tres momentos clave de las Hojas de Datos para entender qué preguntas protegen a las personas.",
  "controlsLabel": "Seleccioná una etapa del ciclo de datos",
  "sourceNote": "Gebru, Morgenstern, Vecchione, Vaughan, Wallach, Daumé III & Crawford · arXiv:1803.09010",
  "items": [
    {
      "label": "Origen y permiso",
      "tone": "azul",
      "status": "Etapas 1 a 3 · Motivación, composición y recolección",
      "heading": "Saber de dónde salieron los datos y si hubo consentimiento",
      "summary": "Documentar quién financió la recolección, a quién representa la muestra y si las personas autorizaron el uso de su información.",
      "doList": [
        "Preguntar si los datos que alimentan una app escolar o médica fueron obtenidos con consentimiento claro.",
        "Verificar si las personas de nuestra edad, región o idioma están bien representadas."
      ],
      "avoidList": [
        "Tratar millones de datos bajados de internet como si fueran una muestra justa y neutral de la sociedad."
      ],
      "metaphor": "Antes de cocinar, mirar de qué campo vino la harina y si llegó en buenas condiciones."
    },
    {
      "label": "Limpieza y etiquetas",
      "tone": "naranja",
      "status": "Etapa 4 · Preprocesamiento y clasificación humana",
      "heading": "Detrás de cada 'dato limpio' hubo criterios y trabajo humano",
      "summary": "Decidir qué ejemplos se borran o cómo se etiqueta una imagen introduce criterios subjetivos que marcan el comportamiento final del sistema.",
      "doList": [
        "Valorar proyectos que explican cómo filtraron y clasificaron sus datos antes de entrenar.",
        "Recordar que el etiquetado suele involucrar decisiones culturales que merecen revisión."
      ],
      "avoidList": [
        "Creer que un sistema de IA aprende solo de hechos puros sin intervención humana."
      ],
      "metaphor": "Tamizar mal un ingrediente o cambiar una medida sin anotarlo transforma por completo la receta."
    },
    {
      "label": "Usos y cuidado",
      "tone": "verde",
      "status": "Etapas 5 a 7 · Usos prohibidos, distribución y mantenimiento",
      "heading": "Una base útil para una tarea puede ser peligrosa en otra",
      "summary": "Reutilizar datos viejos fuera de su contexto original genera daños evitables si nadie se hace cargo de actualizarlos o corregir errores.",
      "doList": [
        "Exigir canales claros para reportar fallas o pedir que se corrijan datos erróneos.",
        "Comprobar que existan responsables visibles del mantenimiento a lo largo del tiempo."
      ],
      "avoidList": [
        "Reciclar una base antigua para tomar decisiones críticas en salud, justicia o empleo sin auditarla."
      ],
      "metaphor": "Un ingrediente excelente para una torta no sirve para preparar una medicina."
    }
  ]
}
```

## [humanistic] Cuidar los datos es, en el fondo, cuidar a las personas que están detrás

A veces la palabra “datos” suena fría, como si habláramos de planillas vacías o números abstractos. Pero en la vida real, casi todos los datos que entrenan sistemas de inteligencia artificial son huellas de personas concretas: sus rostros, sus consultas médicas, sus escritos, sus trabajos, sus costumbres y sus vulnerabilidades.

Por eso la propuesta de *Datasheets for Datasets* tiene una raíz profundamente ética: nos recuerda que no existe tecnología justa construida sobre el descuido. Así como en cualquier oficio honesto se cuida la materia prima y se responde por lo que se entrega, en la era digital documentar el origen y los límites de los datos es una forma concreta de respetar la dignidad y la privacidad de toda la comunidad.

## [transparency] Referencia verificada y transparencia

- **Nota elaborada con asistencia de Inteligencia Artificial.**
- **Imagen ilustrativa generada con Nano Banana Pro en Antigravity.**
- **Cita completa:** Gebru, T., Morgenstern, J., Vecchione, B., Vaughan, J. W., Wallach, H., Daumé III, H., & Crawford, K. (2018). *Datasheets for Datasets*. Preprint en arXiv (`arXiv:1803.09010`; publicado en *Communications of the ACM*, vol. 64, n.° 12, pp. 86–92, diciembre de 2021). Disponible en [arXiv — arXiv:1803.09010](https://arxiv.org/abs/1803.09010).

## [elevenlabs] Guion de Podcast / Voz para ElevenLabs (~2 minutos)

[tono cálido, cotidiano y didáctico, ritmo sereno]

Hola, soy Profe Vale. [pausa 0.6s] Hoy quiero empezar desde la cocina de casa. [pausa 0.5s] Todos sabemos que podés tener el horno más moderno del barrio, pero si la harina está vencida o húmeda, el pan sale mal. [pausa 0.7s] En inteligencia artificial pasa exactamente lo mismo con los datos.

[pausa 0.8s] Un programa no aprende en el vacío: aprende de millones de ejemplos llamados conjuntos de datos. [pausa 0.6s] Sin embargo, durante años esos archivos circularon y se reutilizaron sin ninguna ficha que explicara de dónde habían salido. [pausa 0.7s] Por eso, en dos mil dieciocho, Timnit Gebru, Kate Crawford y cinco colegas publicaron un trabajo clave llamado *Datasheets for Datasets* (pronunciado "Déitashits for Déitasets"), publicado luego en la revista de la ACM.

[pausa 0.8s] Inspirándose en la industria electrónica —donde hasta la pieza más chiquita trae su hoja técnica—, propusieron que cada conjunto de datos incluya una hoja clara que responda siete grandes preguntas: por qué se creó y quién lo financió, qué contiene, cómo se recolectó y si hubo consentimiento informado, cómo se limpió y etiquetó, para qué usos sirve y para cuáles no, cómo se distribuye y quién se hace cargo de mantenerlo y corregir errores.

[pausa 0.8s] La enseñanza de fondo es muy humana: los datos nunca son neutrales, porque detrás de cada archivo hay personas reales y decisiones reales. [pausa 0.6s] Cuidar los ingredientes es la única manera de construir tecnología justa. [pausa 0.6s] Si querés leer la nota completa y explorar la guía interactiva, te espero en profevale punto com punto ar, barra artículos. [pausa 0.5s] Hasta la próxima.

## [reel] Guion de Social Reel (45 segundos · Instagram / Facebook / YouTube Shorts)

- **Gancho (0–3 s):** "Si la harina está vencida, por más moderno que sea el horno, el pan sale mal. Con la IA pasa exactamente igual."
- **Dirección visual / B-roll:**
  - **0–3 s:** Plano cerrado de Profe Vale mirando la etiqueta de un paquete de harina sobre una mesada de madera con luz natural.
  - **3–18 s:** Fotografía editorial en 35mm de dos adultos revisando ingredientes y un cuaderno de recetas antes de amasar, con paneo suave.
  - **18–32 s:** Corte a Profe Vale enumerando tres preguntas de una Hoja de Datos: "¿De dónde salieron?", "¿Hubo consentimiento?", "¿Para qué NO deben usarse?".
  - **32–45 s:** Placa en crema `#FAF7F2` y azul `#005388` citando Gebru, Crawford et al. (`arXiv:1803.09010`) y `profevale.com.ar/articulos`.
- **Textos en pantalla (overlays):**
  - `0–3 s`: **Si la harina está vencida, el pan sale mal**
  - `8–18 s`: **Datasheets for Datasets: el origen de los datos** *(Gebru, Crawford et al.)*
  - `20–32 s`: **1. Consentimiento · 2. Limpieza y sesgos · 3. Usos permitidos**
  - `35–45 s`: **Los datos nunca son neutros · profevale.com.ar/articulos**
- **Guion hablado (45 segundos):**
  "Si la harina está vencida, por más moderno que sea el horno, el pan sale mal. Con la inteligencia artificial pasa exactamente igual. En dos mil dieciocho, Timnit Gebru, Kate Crawford y su equipo publicaron Datasheets for Datasets, proponiendo que toda base de datos traiga su hoja técnica: para qué se creó, si las personas dieron consentimiento, cómo se limpió, para qué usos no sirve y quién corrige sus errores. Detrás de los datos siempre hay personas reales. Leé la nota completa en profevale punto com punto ar."
