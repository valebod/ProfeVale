---
article_id: "ART-030"
status: "draft"
title: "Sesgos ocultos en la medicina algorítmica: por qué elegir mal qué medir perjudica a los pacientes"
slug: "sesgo-especificacion-medicina-algoritmica"
date: "2026-12-08"
category: "sesgos-y-derechos"
tags: ["salud", "sesgos algorítmicos", "medicina", "equidad", "evaluación"]
read_time: "3 min"
summary: "Un estudio del filósofo de la ciencia Eran Tal advierte que muchos algoritmos médicos fallan no solo por datos incompletos, sino por el sesgo de especificación: miden lo que ocurrió en el pasado en lugar de lo que el paciente realmente necesitaría."
source_url: "https://arxiv.org/abs/2308.02081"
source_doi: "arXiv:2308.02081"
source_title: "Target specification bias, counterfactual prediction, and algorithmic fairness in healthcare"
source_citation: "Tal, E. (2023). Target specification bias, counterfactual prediction, and algorithmic fairness in healthcare. Actas de AAAI/ACM AIES '23 · arXiv:2308.02081."
image: "img/sesgo-especificacion-medicina-algoritmica.jpg"
image_alt: "Fotografía editorial en película 35 mm de un consultorio luminoso: una médica escucha con atención a un paciente mayor mientras anota en una ficha de papel sobre el escritorio, con una computadora en segundo plano desenfocada."
has_widget: false
nano_banana_style: "editorial-35mm"
nano_banana_prompt: "Warm editorial 35mm documentary photograph inside a sunlit neighborhood medical consultation room. A compassionate doctor in a clean coat sits across a wooden desk, making genuine eye contact and listening attentively to a 65-year-old patient while writing notes on a paper medical chart; a computer monitor sits softly out of focus in the background. Natural window light, authentic skin tones, Kodak Portra 400 grain, subtle palette of warm cream (#FAF7F2), deep ocean blue (#005388), and natural wood tones. No text, no readable labels, no watermarks."
---

## [hook] ¿Juzgarías cuán enfermo está un vecino mirando únicamente cuánto gastó en la farmacia?

Imaginá que en una salita de barrio tienen que decidir a qué vecinos llamar primero para un seguimiento médico especial. En lugar de revisar los análisis y escuchar los síntomas, alguien propone un atajo rápido: «Miremos cuánto dinero gastó cada paciente en consultas y remedios el año pasado; quien gastó más, seguro está más enfermo».

A primera vista suena lógico, pero cualquiera que conozca la vida real detecta enseguida el error: mucha gente con dolores crónicos o enfermedades serias **gastó menos simplemente porque no pudo pagar la consulta, le costó conseguir turno o vive lejos del hospital**. Si usás la factura como termómetro de la salud, dejás afuera justo a quien más cuidado necesita. Eso mismo ocurre en sistemas de inteligencia artificial usados en medicina, y tiene un nombre preciso que analizó el filósofo de la ciencia **Eran Tal** en un trabajo presentado en la conferencia **AAAI/ACM AIES** y disponible en **arXiv**.

## [breakdown] Qué es el «sesgo de especificación» en salud, explicado sin vueltas

Cuando se habla de sesgos en la inteligencia artificial médica, solemos pensar en bases de datos incompletas o mal armadas. Sin embargo, Eran Tal —investigador especializado en filosofía de la medición y ética de datos en la Universidad McGill— demuestra que existe un problema igual de profundo y mucho menos visible: el **sesgo de especificación del objetivo** (*target specification bias*).

¿De qué se trata? Aparece cuando **lo que el algoritmo fue entrenado para predecir no coincide con lo que los médicos y hospitales realmente necesitan saber**. Tal muestra que este error persiste incluso cuando los datos parecen limpios y prolijos, porque nace en la pregunta misma que se le hizo a la máquina.

El ejemplo más citado en la literatura médica —estudiado originalmente por Ziad Obermeyer y colegas en 2019— ilustra exactamente ese desvío: un algoritmo comercial usado para asignar programas de seguimiento a pacientes utilizaba el **gasto sanitario futuro** como sustituto de la **necesidad médica**. Como distintos grupos poblacionales enfrentan barreras desiguales de acceso al sistema de salud, históricamente se gasta menos en pacientes con menos recursos o menor acceso. Resultado: el algoritmo les asignaba un puntaje de riesgo más bajo aunque estuvieran igual o más enfermos que otros pacientes.

Tal da un paso más y señala una confusión clave en la medicina algorítmica: **la brecha contrafáctica**. En un consultorio, el equipo de salud necesita hacerse preguntas sobre lo que *pasaría si* se interviene: «¿Cómo evolucionaría esta persona si le damos este tratamiento a tiempo?». En cambio, los modelos habituales de aprendizaje automático se entrenan únicamente con registros de lo que *efectivamente ocurrió* en el pasado, bajo condiciones y desigualdades ya existentes.

Si esa diferencia no se corrige, los sistemas parecen muy precisos en los papeles matemáticos, pero en la práctica reparten mal los recursos y pueden empujar decisiones clínicas equivocadas. Para enfrentarlo, Tal propone apoyarse en la **metrología** —la ciencia de medir con rigor, la misma que exige calibrar bien una balanza antes de pesar— para revisar si cada indicador realmente mide salud y no una huella de desigualdad previa.

## [humanistic] Medir bien también es una forma de cuidar

En medicina, elegir qué medimos nunca es un detalle técnico neutral: es una decisión ética sobre a quién vemos y a quién volvemos invisible. Una balanza descalibrada no es malvada, pero si nadie la revisa termina perjudicando siempre a los mismos.

La inteligencia artificial puede ser una gran aliada para detectar patrones complejos, organizar historias clínicas y dar más tiempo a los profesionales. Pero ningún algoritmo sabe qué significa acompañar a una persona con miedo en una sala de espera ni distinguir por qué alguien faltó a tres turnos seguidos. Por eso la salud del futuro necesita herramientas bien calibradas, auditadas con transparencia y, por encima de todo, subordinadas siempre al criterio clínico y a la escucha humana.

## [transparency] Referencia verificada y transparencia

- **Nota elaborada con asistencia de Inteligencia Artificial.**
- **Imagen ilustrativa generada con Nano Banana Pro en Antigravity.**
- **Cita completa:** Tal, E. (2023). *Target specification bias, counterfactual prediction, and algorithmic fairness in healthcare*. En Proceedings of the 2023 AAAI/ACM Conference on AI, Ethics, and Society (AIES '23). Disponible en [arXiv (arXiv:2308.02081)](https://arxiv.org/abs/2308.02081).

## [elevenlabs] Guion de Podcast / Voz para ElevenLabs (~2 minutos)

[tono cálido, reflexivo y claro, como explicando una idea importante en una charla entre amigos]

Hola, soy Profe Vale. [pausa 0.6s] Te propongo pensar en una escena muy cotidiana. [pausa 0.5s] Si en un centro de salud quieren saber qué vecinos necesitan atención urgente, ¿alcanzaría con mirar cuánto gastó cada uno en remedios el año pasado? [pausa 0.7s] Seguramente me dirías que no: alguien puede estar muy enfermo y haber gastado poco porque no consiguió turno o no pudo pagar la consulta.

[pausa 0.8s] Exactamente ese problema aparece en muchos algoritmos usados en medicina, y fue analizado por el investigador Eran Tal en su trabajo *Target specification bias, counterfactual prediction, and algorithmic fairness in healthcare* (pronunciado "Tárguet espesifikéishon báias, caunterfácchual predícshon, and algorítmic férnes in jélzker"), publicado en arXiv en dos mil veintitrés.

[pausa 0.8s] Tal explica lo que llama el **sesgo de especificación**: ocurre cuando el dato que elige la máquina para medir no coincide con lo que los médicos necesitan de verdad. [pausa 0.6s] Como en el famoso caso estudiado por Obermeyer, donde un sistema usaba el gasto médico histórico para calcular el riesgo de los pacientes, dejando atrás a personas más enfermas que simplemente habían tenido menos acceso a consultas.

[pausa 0.8s] Pero el autor señala algo todavía más profundo. [pausa 0.5s] Los médicos necesitan preguntarse qué pasaría *si* intervienen a tiempo; en cambio, los modelos automáticos suelen mirar solo lo que ya pasó en historias clínicas atravesadas por desigualdades. [pausa 0.7s] Por eso, aunque el sistema parezca exacto en una planilla, puede equivocarse justo con quienes más ayuda necesitan.

[pausa 0.8s] Su propuesta viene de la metrología, la ciencia de medir con precisión: antes de confiar en una herramienta, hay que calibrar bien qué estamos midiendo y para quién. [pausa 0.6s] Porque en salud, la tecnología sirve solo cuando acompaña la escucha humana, nunca cuando la reemplaza. [pausa 0.6s] Podés leer la nota completa y acceder al estudio original en profevale punto com punto ar, barra artículos. [pausa 0.5s] Te espero allá.

## [reel] Guion de Social Reel (45 segundos · Instagram / Facebook / YouTube Shorts)

- **Gancho (0–3 s):** "¿Un algoritmo médico puede parecer perfecto en los números y aun así dejar afuera al paciente más enfermo?"
- **Dirección visual / B-roll:**
  - **0–3 s:** Profe Vale a cámara con gesto cercano sosteniendo una balanza pequeña de cocina o un termómetro cotidiano como metáfora visual.
  - **3–18 s:** Fotografía editorial 35 mm de la médica escuchando al paciente en consultorio luminoso con paneo lento.
  - **18–34 s:** Placa gráfica limpia de contraste en colores ProfeVale: `Lo que a veces mide la IA: gasto pasado` (naranja) frente a `Lo que necesita el médico: cuidado a tiempo` (azul/verde).
  - **34–45 s:** Profe Vale cerrando a cámara recordando que en salud la tecnología acompaña, no reemplaza la escucha humana.
- **Textos en pantalla (overlays):**
  - `0–3 s`: **Cuando un algoritmo médico mide lo equivocado**
  - `8–17 s`: **Gastar menos en salud no significa estar más sano**
  - `18–33 s`: **Sesgo de especificación: elegir mal qué medir perjudica pacientes**
  - `35–45 s`: **Más tecnología calibrada, más escucha humana · profevale.com.ar/articulos**
- **Guion hablado (45 segundos):**
  "¿Sabías que un algoritmo médico puede parecer exacto en las estadísticas y aun así dejar atrás a quien más necesita atención? Se llama sesgo de especificación y lo analiza el investigador Eran Tal en arXiv. Pasa cuando el programa mide una cosa distinta a la que importa de verdad: por ejemplo, usar el gasto médico pasado para estimar cuán enferma está una persona. Quien tuvo menos acceso a consultas gastó menos, aunque estuviera peor. Por eso los sistemas de salud necesitan controles rigurosos como los de cualquier balanza clínica y, sobre todo, el criterio irremplazable de un profesional que te escuche. Leé la nota completa en profevale punto com punto ar."
