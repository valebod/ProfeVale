---
article_id: "ART-052"
status: "published"
publish_priority: "Inmediata"
publish_hour: "11:00"
title: "Hablar de otros con un chatbot: por qué el 65 % de las consultas expone datos de terceros"
slug: "hablar-de-otros-chatbot-privacidad-terceros"
date: "2026-12-30"
category: "vigilancia-y-privacidad"
tags: ["privacidad", "datos personales", "chatbots", "terceros", "cuidado digital"]
read_time: "3 min"
summary: "Al pedirle ayuda a un chatbot, muchas personas copian mensajes, diagnósticos o conflictos donde aparecen familiares, alumnos o colegas que jamás dieron su consentimiento. Un análisis de 308.962 conversaciones reales halló menciones a terceras personas en el 65 % de los mensajes."
source_url: "https://arxiv.org/abs/2612.37647"
source_doi: "arXiv:2612.37647"
source_title: "About Them, Without Them: Understanding Third-Party Privacy in LLM-Based Conversational Agents"
source_citation: "Staufer, D., Gilbert, M., Lisker, M., Asghari, H., Berendt, B., & Morehouse, K. (2026). About Them, Without Them: Understanding Third-Party Privacy in LLM-Based Conversational Agents. arXiv:2612.37647."
image: "img/hablar-de-otros-chatbot-privacidad-terceros.jpg"
image_alt: "Fotografía editorial en película de 35 mm en la entrada tranquila de un edificio antiguo con luz natural de tarde: un buzón metálico comunitario de bronce gastado con varias ranuras numeradas sin nombres legibles y una llave pequeña apoyada en el borde de piedra, con reflejos suaves de hojas de árbol en el vidrio lateral."
has_widget: true
nano_banana_style: "editorial-35mm"
nano_banana_prompt: "Editorial 35mm Kodak Portra 400 documentary photograph at the quiet entrance vestibule of a classic neighborhood apartment building in soft afternoon light: a weathered brushed brass communal wall mailbox bank with numbered slots without readable names, and a single small brass key resting on a pale limestone ledge beside softly reflected green tree foliage on the glass entry door. Natural film grain, shallow depth of field, warm cream (#FAF7F2), deep ocean blue (#005388), and olive green (#75A90F) accents, no people, no screens, no readable text, no logos."
---

## [hook] Cuando le contás al chat un problema de un alumno, un familiar o un colega, ¿quién autorizó esa charla?

Imaginá que recibís un correo delicado de un compañero de trabajo, un informe médico de tu papá o una nota de la familia de un estudiante, y para responder mejor copiás y pegás todo el texto en un chatbot pidiéndole que te ayude a redactar la contestación.

Lo hacemos casi sin pensar, con buena intención y apuro. Pero en ese instante subimos a una plataforma externa la historia, el nombre o el conflicto de alguien que **no está ahí, no lo sabe y nunca dio permiso**. Una investigación publicada en diciembre de 2026 puso la lupa sobre ese punto ciego y midió qué tan frecuente es en el uso cotidiano.

## [breakdown] Dos de cada tres conversaciones incluyen a personas que no están presentes

Para entender la magnitud del fenómeno, el estudio revisó un conjunto depurado de **308.962 mensajes reales** tomados de una base pública de conversaciones con asistentes de inteligencia artificial. Allí buscó referencias a lo que llamó **«terceras personas conversacionales»**: individuos mencionados dentro del pedido del usuario pero ausentes de la charla.

Los números sorprenden por su escala:

- **El 65 % de los mensajes analizados** —**200.829 de los 308.962**— incluía menciones a terceras personas.
- **Más de 370.000 referencias identificables:** a lo largo del material examinado se detectaron más de trescientas setenta mil anotaciones donde esas terceras personas podían ser identificadas de forma directa.
- **No todas las menciones tienen el mismo riesgo:** para distinguir una charla inofensiva sobre un personaje de ficción de una exposición sensible, el equipo clasificó los pedidos en cuatro dimensiones: el **ámbito** (personal, laboral o educativo, médico, legal o público), **quién aparece nombrado** (una persona concreta con nombre, alguien sin nombrar, un grupo o un personaje ficticio), qué tan **identificable** resulta y **qué se le pide hacer a la máquina** (ayudar a actuar, consultar sobre esa persona, editar un texto ajeno o simular cómo respondería).

El riesgo real no está repartido al azar: se concentra justamente cuando se cruzan **personas concretas e identificables** con **ámbitos sensibles** como la salud, la escuela, el trabajo o asuntos legales.

## [widget] Cuántas conversaciones cotidianas involucran a terceras personas

```json
{
  "type": "chartjs",
  "title": "Presencia de terceras personas en conversaciones reales con IA",
  "subtitle": "Proporción hallada sobre 308.962 mensajes de un solo turno examinados en la base pública WildChat-4.8M (dic. 2026).",
  "ariaLabel": "Gráfico de barras comparando el 65 % de mensajes que involucran a terceras personas (200.829 mensajes) frente al 35 % restante (108.133 mensajes) sobre un total de 308.962 mensajes analizados.",
  "caption": "El 65 % de los mensajes revisados (200.829 de 308.962) mencionaba a terceras personas ausentes, sumando más de 370.000 referencias directamente identificables.",
  "sourceNote": "Análisis sobre 308.962 mensajes examinados de WildChat-4.8M (diciembre 2026) · Referencia al pie",
  "tableHeaders": ["Categoría en los mensajes analizados", "Cantidad", "Porcentaje"],
  "tableRows": [
    { "label": "Mensajes con terceras personas involucradas", "values": ["200.829 mensajes", "65,0 %"] },
    { "label": "Mensajes sin terceras personas detectadas", "values": ["108.133 mensajes", "35,0 %"] },
    { "label": "Total de mensajes examinados", "values": ["308.962 mensajes", "100 %"] }
  ],
  "chart": {
    "type": "bar",
    "data": {
      "labels": [
        "Con terceras personas (200.829)",
        "Sin terceras personas (108.133)"
      ],
      "datasets": [
        {
          "label": "Porcentaje (%)",
          "data": [65.0, 35.0],
          "backgroundColor": [
            "#005388",
            "#75A90F"
          ],
          "borderRadius": 8,
          "maxBarThickness": 44
        }
      ]
    },
    "options": {
      "indexAxis": "y",
      "responsive": true,
      "maintainAspectRatio": false,
      "plugins": {
        "legend": { "display": false }
      },
      "scales": {
        "x": {
          "beginAtZero": true,
          "max": 100,
          "ticks": { "color": "#13263A" },
          "grid": { "color": "#E5DFD5" }
        },
        "y": {
          "ticks": { "color": "#13263A" },
          "grid": { "display": false }
        }
      }
    }
  }
}
```

## [humanistic] Cuidar la privacidad también es cuidar el nombre del otro

Solemos pensar la privacidad como algo individual: «yo decido qué cuento de mí». Pero en la vida real nuestros datos están entrelazados con los de nuestra familia, nuestros estudiantes, nuestros pacientes y nuestros compañeros de trabajo.

Antes de pegar un correo, un estudio médico o un conflicto escolar en un chat de inteligencia artificial, alcanza con un gesto simple de cuidado mutuo: **borrar nombres propios, documentos, instituciones y datos que identifiquen a la persona**. Pedir ayuda tecnológica no tiene por qué significar contarle la vida ajena a un servidor desconocido.

## [transparency] Referencia verificada y transparencia

- **Nota elaborada con asistencia de Inteligencia Artificial.**
- **Imagen ilustrativa generada con Nano Banana Pro en Antigravity.**
- **Cita completa:** Staufer, D., Gilbert, M., Lisker, M., Asghari, H., Berendt, B., & Morehouse, K. (2026). *About Them, Without Them: Understanding Third-Party Privacy in LLM-Based Conversational Agents*. arXiv. Disponible en [arXiv:2612.37647](https://arxiv.org/abs/2612.37647).

## [elevenlabs] Guion de Podcast / Voz para ElevenLabs (~2 minutos)

[tono cálido, cercano y claro, ritmo pausado]

Hola, soy Profe Vale. [pausa 0.6s] Alguna vez seguro te pasó: te llega un mensaje complicado de un colega, de un familiar o de la escuela, lo copiás y lo pegás en un chatbot para que te ayude a responder con calma. [pausa 0.5s] Parece un gesto inofensivo, pero hay un detalle enorme que casi nunca registramos: la otra persona no sabe que su historia terminó adentro de esa conversación.

[pausa 0.7s] Una investigación publicada en diciembre de 2026 examinó más de trescientas ocho mil conversaciones reales con asistentes de inteligencia artificial para medir cuántas veces hablamos de gente que no está presente. [pausa 0.5s] El resultado sorprende: el sesenta y cinco por ciento de los mensajes analizados —más de doscientos mil— involucraba a terceras personas, y en total aparecieron más de trescientas setenta mil menciones directamente identificables.

[pausa 0.7s] Por supuesto, no es lo mismo pedirle al chat que resuma un cuento sobre un personaje ficticio que copiar un diagnóstico médico real, un legajo escolar o una discusión legal con nombre y apellido. [pausa 0.5s] El riesgo se concentra justamente ahí: cuando combinamos datos que permiten identificar a alguien real con temas delicados de salud, trabajo, educación o justicia.

[pausa 0.7s] La privacidad no es solo mía o tuya: es compartida. [pausa 0.4s] Antes de consultar una herramienta de inteligencia artificial sobre una situación real, acostumbrate a cambiar los nombres, sacar teléfonos, direcciones o datos escolares, y contar el caso en términos generales. [pausa 0.6s] Tenés la nota completa y el gráfico interactivo en profevale punto com punto ar, barra artículos. Te espero allá.

## [reel] Guion de Social Reel (45 segundos · Instagram / Facebook / YouTube Shorts)

- **Gancho (0–3 s):** "¿Alguna vez pegaste un correo o un mensaje de otra persona en ChatGPT para responderlo? Ojo con este dato."
- **Dirección visual / B-roll:**
  - **0–3 s:** Profe Vale a cámara con tono cercano y claro.
  - **3–18 s:** Fotografía editorial 35 mm del buzón comunitario de bronce con ranuras sin nombres y llave sobre piedra.
  - **18–34 s:** Placa limpia con gráfico interactivo: `308.962 mensajes analizados` · `65 % menciona a terceros ausentes` · `+370.000 referencias identificables`.
  - **34–45 s:** Profe Vale cerrando a cámara con consejo práctico de anonimización.
- **Textos en pantalla (overlays):**
  - `0–3 s`: **¿Cuidás la privacidad de los demás en la IA?**
  - `7–17 s`: **65 % de los chats expone a terceros (dic. 2026)**
  - `18–33 s`: **Sacá nombres, datos médicos y escolares antes de pegar**
  - `35–45 s`: **profevale.com.ar/articulos**
- **Guion hablado (45 segundos):**
  "Cuando copiás un mensaje ajeno o un problema laboral en un chatbot para pedir consejo, estás compartiendo datos de alguien que nunca dio permiso. Una investigación de diciembre de 2026 revisó más de trescientas ocho mil conversaciones reales con inteligencia artificial y descubrió que el sesenta y cinco por ciento mencionaba a terceras personas ausentes, con más de trescientas setenta mil referencias directamente identificables. El mayor peligro aparece en temas médicos, escolares, laborales o legales. Antes de pegar un texto en un chat, borrá nombres, datos personales y cualquier pista que identifique a la otra persona. Leé la nota y mirá el gráfico interactivo en profevale punto com punto ar."
