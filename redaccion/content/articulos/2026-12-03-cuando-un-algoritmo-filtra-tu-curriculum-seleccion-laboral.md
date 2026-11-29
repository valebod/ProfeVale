---
article_id: "ART-015"
status: "draft"
title: "Cuando un algoritmo filtra tu currículum: qué esconden las herramientas automáticas de selección laboral"
slug: "cuando-un-algoritmo-filtra-tu-curriculum-seleccion-laboral"
date: "2026-12-03"
category: "trabajo-y-dignidad"
tags: ["selección laboral", "currículum", "sesgos", "dignidad humana", "Rerum Novarum", "ACM FAccT"]
read_time: "3 min"
summary: "Una investigación de Manish Raghavan, Solon Barocas, Jon Kleinberg y Karen Levy analizó 18 proveedores de software de selección laboral y mostró por qué sus promesas de 'cero sesgos' son difíciles de verificar y pueden repetir viejas injusticias."
source_url: "https://dl.acm.org/doi/10.1145/3351095.3372828"
source_doi: "10.1145/3351095.3372828"
source_title: "Mitigating Bias in Algorithmic Hiring: Evaluating Claims and Practices"
source_citation: "Raghavan, M., Barocas, S., Kleinberg, J., & Levy, K. (2020). Mitigating Bias in Algorithmic Hiring: Evaluating Claims and Practices. Proceedings of the 2020 Conference on Fairness, Accountability, and Transparency (FAT* '20), 469–481. DOI: 10.1145/3351095.3372828."
image: "img/cuando-un-algoritmo-filtra-tu-curriculum-seleccion-laboral.jpg"
image_alt: "Fotografía editorial en 35mm de una oficina luminosa donde dos personas adultas —una postulante de unos cincuenta años y un entrevistador— conversan cara a cara sobre una mesa de madera con un currículum impreso, cuadernos y café, en un clima de escucha respetuosa."
has_widget: true
nano_banana_style: "editorial-35mm"
nano_banana_prompt: "Editorial 35mm photograph shot on Kodak Portra 400, warm natural daylight through large windows of a modest neighborhood office. A relatable 50-year-old job applicant and an attentive human interviewer seated across a wooden table with a printed resume, a fountain pen, and two ceramic coffee mugs, engaged in respectful face-to-face conversation. Natural film grain, shallow depth of field, warm cream, deep ocean blue, and muted terracotta tones. No glowing screens, no sci-fi interfaces, no text."
---

## [hook] Antes de que alguien lea tu nombre, un filtro silencioso ya decidió si pasás

Buscar trabajo después de los cuarenta o de los cincuenta ya trae suficientes nervios como para sumarle una puerta invisible. Mandás tu currículum con esfuerzo, actualizás tus referencias, te preparás para explicar tu experiencia… y a los pocos minutos llega un correo automático que dice que tu perfil “no coincide con la búsqueda”. Nadie te escuchó, nadie preguntó por ese año en que cuidaste a un familiar ni por el oficio que aprendiste en la práctica.

Cada vez más empresas utilizan programas automáticos para preseleccionar candidatos mediante currículums, juegos digitales o grabaciones de video. Sus fabricantes suelen promocionarlos como más rápidos y “libres de prejuicios humanos”. Pero ¿es verdad que un algoritmo elige con mayor justicia que una persona?

## [breakdown] Qué descubrió la investigación de ACM FAT* 2020 sobre selección algorítmica

En el estudio *Mitigating Bias in Algorithmic Hiring: Evaluating Claims and Practices*, presentado en la conferencia académica **ACM FAT\* 2020** (hoy conocida como **ACM FAccT**), los investigadores **Manish Raghavan, Solon Barocas, Jon Kleinberg y Karen Levy** analizaron de manera sistemática las prácticas y declaraciones públicas de **18 proveedores comerciales** de herramientas de evaluación previa al empleo, entre ellos plataformas que analizan cuestionarios, juegos cognitivos y entrevistas en video.

El primer hallazgo es revelador: aunque muchas compañías afirman en su publicidad que sus sistemas son “imparciales” o que “eliminan el sesgo”, sus algoritmos y bases de datos se guardan como **secretos comerciales**. Eso impide que auditores independientes, trabajadores o aspirantes verifiquen si esas promesas se cumplen en la realidad. Además, no existe un estándar común en la industria sobre qué significa exactamente “justicia” o “validez” en un proceso de contratación.

El segundo punto clave está en **cómo aprende el programa**. Para predecir quién será un “buen empleado”, el software necesita datos históricos: por ejemplo, calificaciones de antiguos jefes o tiempo de permanencia en el puesto. Pensalo como elegir a los próximos docentes de una escuela mirando únicamente una foto vieja de quiénes recibieron premios veinte años atrás. Si en el pasado una empresa contrató menos mujeres, descartó personas mayores o evaluó con sesgo a ciertos grupos, el algoritmo aprende esos mismos patrones y los reproduce con apariencia de cálculo matemático neutral.

El estudio también analiza un nudo legal y técnico importante. Algunos proveedores intentan corregir el **impacto dispar** —es decir, cuando un filtro perjudica desproporcionadamente a un grupo protegido— quitando variables relacionadas con género o edad o ajustando el modelo. Sin embargo, para medir si un sistema discrimina, hace falta recolectar datos demográficos sensibles, algo que choca a menudo con leyes de privacidad y normas antidiscriminatorias. Por eso los autores concluyen que el sesgo en la contratación no se resuelve con un botón automático: exige **transparencia verificable, auditorías externas y responsabilidad humana** en cada etapa.

## [widget] Detrás del filtro automático: qué observar en la selección laboral

```json
{
  "type": "interactive-matrix",
  "title": "Tres claves del estudio de Raghavan, Barocas, Kleinberg y Levy (FAT* 2020)",
  "subtitle": "Explorá por qué las herramientas automáticas de Recursos Humanos necesitan control humano y reglas claras.",
  "controlsLabel": "Seleccioná un aspecto del proceso",
  "sourceNote": "Raghavan, Barocas, Kleinberg & Levy · ACM FAT* (2020)",
  "items": [
    {
      "label": "Promesas opacas",
      "tone": "naranja",
      "status": "Hallazgo clave · 18 proveedores analizados",
      "heading": "Decir que un sistema es 'imparcial' no equivale a probarlo",
      "summary": "Los fabricantes difunden afirmaciones contundentes contra el sesgo, pero mantienen cerrados sus modelos y datos bajo secreto comercial.",
      "doList": [
        "Preguntar si un proceso de búsqueda usa filtros automáticos y bajo qué criterios evalúa.",
        "Exigir auditorías independientes antes de adoptar software de selección en organismos o empresas."
      ],
      "avoidList": [
        "Dar por hecho que un puntaje automático es más objetivo que una entrevista bien preparada.",
        "Aceptar cajas negras en decisiones que definen el sustento de una familia."
      ],
      "metaphor": "Confiar en una balanza de almacén que nadie tiene permiso de revisar ni calibrar."
    },
    {
      "label": "Espejo del pasado",
      "tone": "azul",
      "status": "Riesgo técnico · Datos históricos sesgados",
      "heading": "Si el pasado fue desigual, el algoritmo lo convierte en regla",
      "summary": "Muchos sistemas toman como meta las evaluaciones previas de supervisores o perfiles antiguos, heredando prejuicios de edad, género o trayectoria.",
      "doList": [
        "Revisar si los criterios de un puesto reflejan tareas reales y no moldes rígidos del pasado.",
        "Valorar trayectorias diversas, aprendizaje continuo y pausas de cuidado familiar."
      ],
      "avoidList": [
        "Reducir el potencial de una persona a palabras clave o gestos medidos en un video breve."
      ],
      "metaphor": "Elegir al próximo cocinero midiendo solo si se parece físicamente al cocinero anterior."
    },
    {
      "label": "Derecho a escucha",
      "tone": "verde",
      "status": "Garantía humana · Decisión con rostro",
      "heading": "Evaluar a alguien para trabajar requiere encuentro real",
      "summary": "Las leyes antidiscriminatorias y la ética laboral piden alternativas menos dañinas y revisión humana frente a cualquier descarte automático.",
      "doList": [
        "Informar con claridad a cada postulante cuando interviene un sistema automatizado.",
        "Mantener instancias de entrevista humana y devolución respetuosa."
      ],
      "avoidList": [
        "Delegar en un algoritmo la puerta de entrada al empleo sin supervisión ni derecho a revisión."
      ],
      "metaphor": "Una historia laboral se conversa alrededor de una mesa, no se descarta en un segundo por un filtro mudo."
    }
  ]
}
```

## [humanistic] Una persona que busca trabajo no es un archivo para descartar

Cuando un currículum queda atrapado en un filtro opaco, lo que está en juego no es solo un trámite administrativo: es la posibilidad concreta de sostener un hogar, desplegar un oficio y sentirse parte útil de la comunidad. Hace más de un siglo, en 1891, la encíclica social *Rerum Novarum* recordó una verdad que sigue iluminando nuestra época: el trabajo humano nunca puede tratarse como una simple mercancía sometida únicamente a la conveniencia o al cálculo mecánico.

En sintonía con la mirada humanista de *Magnifica Humanitas*, cada postulante lleva consigo una biografía irrepetible: años de experiencia, vocación, responsabilidades de cuidado y capacidad de aprender cosas nuevas. Un programa puede ayudar a ordenar carpetas o agendar entrevistas, pero jamás debería reemplazar la mirada atenta y justa de otro ser humano capaz de reconocer la dignidad de quien se presenta a ofrecer su trabajo.

## [transparency] Referencia verificada y transparencia

- **Nota elaborada con asistencia de Inteligencia Artificial.**
- **Imagen ilustrativa generada con Nano Banana Pro en Antigravity.**
- **Cita completa:** Raghavan, M., Barocas, S., Kleinberg, J., & Levy, K. (2020). *Mitigating Bias in Algorithmic Hiring: Evaluating Claims and Practices*. En *Proceedings of the 2020 Conference on Fairness, Accountability, and Transparency (FAT\* '20)*, Barcelona, pp. 469–481. Disponible en [ACM Digital Library — DOI 10.1145/3351095.3372828](https://dl.acm.org/doi/10.1145/3351095.3372828).

## [elevenlabs] Guion de Podcast / Voz para ElevenLabs (~2 minutos)

[tono cálido, firme y empático, ritmo sereno]

Hola, soy Profe Vale. [pausa 0.6s] Hoy quiero hablar de algo que preocupa a muchísima gente que busca trabajo o cambia de rumbo después de los cuarenta: qué pasa cuando el primero que lee tu currículum no es una persona, sino un algoritmo.

[pausa 0.8s] Muchas empresas compran programas que filtran currículums, evalúan juegos digitales o analizan entrevistas grabadas en video, bajo la promesa de eliminar los prejuicios humanos. [pausa 0.6s] Pero en dos mil veinte, cuatro investigadores —Manish Raghavan, Solon Barocas, Jon Kleinberg y Karen Levy— publicaron en la conferencia académica ACM FAT* (pronunciado "A-C-M Fat Star") un análisis detallado de dieciocho proveedores comerciales de este tipo de software.

[pausa 0.8s] ¿Qué encontraron? [pausa 0.5s] Primero, que casi todas las promesas de “cero sesgos” descansan sobre sistemas cerrados bajo secreto comercial, imposibles de auditar por fuera. [pausa 0.7s] Y segundo, que estos programas aprenden mirando datos del pasado. [pausa 0.5s] Es como elegir al próximo cocinero de un restaurante midiendo únicamente cuánto se parece al cocinero de hace veinte años: si antes hubo discriminación por edad o por género, el programa la repite disfrazada de cálculo objetivo.

[pausa 0.8s] Hace más de un siglo, *Rerum Novarum* (pronunciado "Rérum Novárum") ya nos advertía que el trabajo humano no es una mercancía. [pausa 0.6s] Y la tradición de *Magnifica Humanitas* (pronunciado "Mañífica Umanítas") nos recuerda que detrás de cada currículum hay una vida entera que merece escucha real, no un descarte automático.

[pausa 0.7s] La tecnología puede ordenar archivos, pero reconocer el valor de una persona sigue siendo tarea humana. [pausa 0.6s] Te invito a leer la nota completa y su guía interactiva en profevale punto com punto ar, barra artículos. [pausa 0.5s] Hasta la próxima.

## [reel] Guion de Social Reel (45 segundos · Instagram / Facebook / YouTube Shorts)

- **Gancho (0–3 s):** "¿Y si tu currículum fue rechazado antes de que ningún ser humano leyera tu nombre?"
- **Dirección visual / B-roll:**
  - **0–3 s:** Plano cerrado de un currículum impreso sobre un escritorio de madera mientras la mano de Profe Vale apoya un lápiz al costado con calma.
  - **3–18 s:** Fotografía editorial en 35mm de la entrevista cara a cara entre dos adultos en una oficina luminosa, con movimiento suave de cámara.
  - **18–32 s:** Corte a Profe Vale explicando tres alertas del estudio: "18 plataformas analizadas", "Secretos comerciales sin auditoría", "Datos del pasado que repiten sesgos".
  - **32–45 s:** Placa sobria en crema `#FAF7F2` y azul `#005388` citando ACM FAT* 2020 y `profevale.com.ar/articulos`.
- **Textos en pantalla (overlays):**
  - `0–3 s`: **Cuando un algoritmo filtra tu currículum**
  - `8–18 s`: **18 proveedores analizados · Promesas sin prueba abierta** *(Raghavan et al. · ACM FAT* 2020)*
  - `20–32 s`: **1. Cajas negras · 2. Sesgos históricos · 3. Derecho a mirada humana**
  - `35–45 s`: **El trabajo es dignidad, no un puntaje · profevale.com.ar/articulos**
- **Guion hablado (45 segundos):**
  "¿Y si tu currículum fue rechazado antes de que ningún ser humano leyera tu nombre? Un estudio clave de la conferencia ACM FAT* analizó a dieciocho empresas que venden software para filtrar postulantes y descubrió algo preocupante: muchas prometen cero sesgos, pero sus modelos son cajas negras imposibles de verificar. Además, como aprenden de contrataciones pasadas, pueden repetir viejos prejuicios por edad o género. Un programa puede ordenar archivos, pero evaluar a una persona que ofrece su trabajo exige escucha y dignidad humana. Leé el análisis completo en profevale punto com punto ar."
