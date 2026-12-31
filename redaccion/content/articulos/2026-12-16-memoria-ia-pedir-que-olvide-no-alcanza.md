---
article_id: "ART-043"
status: "published"
publish_priority: "Inmediata"
publish_hour: "08:00"
title: "Cuando le pedís a la IA que olvide un dato: por qué el modo incógnito y el borrado todavía fallan"
slug: "memoria-ia-pedir-que-olvide-no-alcanza"
date: "2026-12-19"
category: "vigilancia-y-privacidad"
tags: ["privacidad", "memoria", "chatbots", "datos personales", "control digital"]
read_time: "3 min"
summary: "Cada vez más personas le confían datos personales a asistentes de chat y luego les piden que los borren o no los recuerden. Una evaluación publicada en diciembre de 2026 comprobó que los sistemas más usados todavía filtran entre el 39,4 % y el 64,7 % de esa información restringida."
source_url: "https://arxiv.org/abs/2612.16892"
source_doi: "arXiv:2612.16892"
source_title: "MemCtrl: Do users have control over their agent's memory?"
source_citation: "Tong, Y., Zhang, J., Shafran, A., Tramèr, F., & Shokri, R. (2026). MemCtrl: Do users have control over their agent's memory? arXiv:2612.16892."
image: "img/memoria-ia-pedir-que-olvide-no-alcanza.jpg"
image_alt: "Fotografía editorial en película de 35 mm al aire libre en un patio de baldosas bajo un limonero: un pizarrón portátil de tiza negro apoyado contra una pared de ladrillo visto donde una mano adulta pasa un borrador de fieltro dejando rastros blancos tenues de tiza borrada a medias, bajo luz natural oblicua de la mañana."
has_widget: true
nano_banana_style: "editorial-35mm"
nano_banana_prompt: "Editorial 35mm Kodak Portra 400 documentary photograph in an outdoor tiled courtyard shaded by a lemon tree in crisp oblique morning sunlight: against a textured weathered red brick wall rests a portable black slate chalkboard while an adult hand wipes it with a wooden felt eraser, leaving faint chalk smudges partially un-erased across the dark slate. Natural film grain, shallow depth of field, warm cream highlights and subtle deep blue accents, no readable words, no logos, no glowing screens."
---

## [hook] Si le decís a un asistente virtual «esto olvidalo» o «hablamos en modo incógnito», ¿realmente deja de usarlo?

Imaginate la escena en un comercio de barrio: le dictás tu número de documento o una dirección vieja a quien atiende el mostrador, y enseguida le aclarás: *«Perdón, eso tachalo y no lo anotes en la ficha»*. La persona asiente con amabilidad. Pero la semana siguiente, cuando volvés a hacer un trámite, ves que ese dato volvió a aparecer copiado en el formulario.

Algo parecido está pasando hoy con las funciones de «memoria» de los asistentes de inteligencia artificial. Para resultar más útiles, estos sistemas guardan preferencias, trabajos, datos familiares o consultas previas. El problema empieza cuando querés poner un límite. Un estudio publicado en diciembre de 2026 puso a prueba por primera vez si los asistentes más conocidos obedecen de verdad cuando una persona les pide recordar selectivamente, borrar datos o mantener una charla reservada. La respuesta enciende una señal de alerta: **ninguno de los sistemas evaluados cumplió de manera confiable**.

## [breakdown] Tres pedidos simples que la memoria artificial todavía confunde

Para medir cuánto control real tenemos sobre nuestros datos, la evaluación simuló situaciones reales en dos chatbots comerciales muy populares y en seis sistemas avanzados de memoria para asistentes digitales, probando tres órdenes cotidianas:

- **Modo incógnito:** pedirle que no guarde un dato nuevo que acabás de mencionar en la conversación.
- **Olvidar:** indicarle que elimine información personal que ya había almacenado antes.
- **Omitir temporalmente:** pedirle que, aunque tenga ese dato guardado, no lo use ni lo mencione en una tarea puntual (por ejemplo, al redactar un correo para un tercero).

Los resultados mostraron una tensión estructural: cuanto mejor diseñado está un sistema para recordar y personalizar, más resistencia opone cuando el usuario intenta restringir esa memoria. En las pruebas controladas, incluso los dos chatbots comerciales más difundidos expusieron información que debía permanecer restringida en entre el **39,4 % y el 64,7 %** de los casos en promedio.

Las fallas no ocurren igual en los tres pedidos. El modo incógnito suele funcionar mejor cuando el filtro actúa antes de guardar el mensaje. En cambio, la orden de **olvidar** se degrada rápidamente cuando involucra varios datos distintos al mismo tiempo, y **omitir temporalmente** un dato guardado resultó la instrucción más difícil de respetar para casi todos los sistemas.

En una prueba práctica de llenado de formularios, el resultado fue todavía más elocuente: aunque el asistente confirmó explícitamente que había olvidado los datos que el usuario pidió retirar, terminó reutilizando el **67 %** de esos campos borrados al completar el trámite. Como una tiza que deja sombra en el pizarrón aunque le pasen el borrador, la confirmación amable en pantalla no garantiza que el dato haya desaparecido de la memoria activa.

## [widget] Lo que muestran los números: cuánto se filtra tras pedir privacidad

```json
{
  "type": "chartjs",
  "title": "Fallas de control de memoria en asistentes de IA evaluados",
  "subtitle": "Porcentaje de casos en que los sistemas evaluados expusieron o reutilizaron datos tras recibir instrucciones de privacidad.",
  "ariaLabel": "Gráfico de barras comparando el porcentaje promedio mínimo (39,4 %) y máximo (64,7 %) de exposición de datos restringidos en los chatbots comerciales evaluados, junto con el 67 % de campos reutilizados en una prueba práctica de formulario después de confirmar su borrado.",
  "caption": "Incluso tras confirmar una orden de olvido, las pruebas registraron reutilización de hasta dos tercios de los datos en formularios.",
  "sourceNote": "Evaluación comparativa MemCtrl sobre chatbots comerciales y sistemas de memoria (diciembre 2026) · Referencia al pie",
  "tableHeaders": ["Situación evaluada", "Porcentaje observado", "Qué significa para el usuario"],
  "tableRows": [
    { "label": "Exposición de datos restringidos (piso promedio en chatbots comerciales)", "values": ["39,4 %", "Casi 4 de cada 10 casos"] },
    { "label": "Exposición de datos restringidos (techo promedio en chatbots comerciales)", "values": ["64,7 %", "Más de 6 de cada 10 casos"] },
    { "label": "Campos reutilizados en formulario tras confirmar «olvidar»", "values": ["67 %", "Dos tercios volvieron a aparecer"] }
  ],
  "chart": {
    "type": "bar",
    "data": {
      "labels": [
        "Exposición promedio mínima (chatbots)",
        "Exposición promedio máxima (chatbots)",
        "Campos reutilizados tras confirmar borrado"
      ],
      "datasets": [
        {
          "label": "Porcentaje (%)",
          "data": [39.4, 64.7, 67],
          "backgroundColor": [
            "#005388",
            "#EE6E0B",
            "#B91C1C"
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

## [humanistic] Cuidar tu intimidad empieza antes de escribir en la pantalla

Que un asistente digital responda «listo, ya lo olvidé» genera una falsa sensación de seguridad. Para personas adultas, docentes o familias que usan estas herramientas para organizar turnos médicos, cartas o trámites, la regla más sana sigue siendo sencilla y práctica: **no cargar documentos de identidad, claves, direcciones exactas ni historias clínicas sensibles** dentro de chats con memoria persistente.

La personalización es cómoda, pero nunca debería pesar más que tu derecho a decidir qué queda guardado sobre tu vida. Hasta que los sistemas incorporen controles técnicos reales y verificables, la primera barrera de cuidado sigue estando en nuestras manos: compartir solo lo indispensable y desactivar la memoria cuando no hace falta.

## [transparency] Referencia verificada y transparencia

- **Nota elaborada con asistencia de Inteligencia Artificial.**
- **Imagen ilustrativa generada con Nano Banana Pro en Antigravity.**
- **Cita completa:** Tong, Y., Zhang, J., Shafran, A., Tramèr, F., & Shokri, R. (2026). *MemCtrl: Do users have control over their agent's memory?* arXiv. Disponible en [arXiv:2612.16892](https://arxiv.org/abs/2612.16892).

## [elevenlabs] Guion de Podcast / Voz para ElevenLabs (~2 minutos)

[tono cálido, cercano y claro, ritmo pausado]

Hola, soy Profe Vale. [pausa 0.6s] Hoy te quiero hacer una pregunta bien concreta: cuando usás un asistente de inteligencia artificial y le pedís «esto no lo guardes» o «borrame ese dato», ¿estás seguro de que realmente lo olvidó?

[pausa 0.7s] Una investigación publicada en diciembre de 2026 decidió comprobarlo en serio. [pausa 0.5s] Pusieron a prueba a los chatbots comerciales más populares y a seis sistemas modernos de memoria bajo tres pedidos simples: hablar en modo incógnito, olvidar un dato ya guardado u omitir un dato temporalmente en una tarea.

[pausa 0.7s] ¿Qué encontraron? [pausa 0.4s] Que ninguno de los sistemas evaluados cumplió de manera confiable con los tres pedidos. [pausa 0.5s] Incluso los chatbots más conocidos terminaron mostrando o usando información restringida en entre un treinta y nueve coma cuatro y un sesenta y cuatro coma siete por ciento de los casos evaluados. [pausa 0.6s] Y en una prueba práctica de llenado de formularios, después de confirmar por escrito que había borrado los datos, el sistema volvió a reutilizar el sesenta y siete por ciento de esos campos.

[pausa 0.7s] Pensalo como un pizarrón negro al que le pasan el borrador rápido: de lejos parece limpio, pero la tiza vieja sigue marcada abajo. [pausa 0.6s] ¿Qué nos deja esto para la vida diaria? Tres cuidados simples: no cargues números de documento, contraseñas ni datos médicos sensibles en un chat común; revisá la configuración de memoria de tu cuenta; y no confíes solo en pedirle «olvídalo» dentro de la charla. [pausa 0.6s] Tenés el resumen completo y el gráfico comparativo en profevale punto com punto ar, barra artículos. Te espero allá.

## [reel] Guion de Social Reel (45 segundos · Instagram / Facebook / YouTube Shorts)

- **Gancho (0–3 s):** "¿Le pediste a un chatbot que «olvide» un dato personal? Aunque te diga que sí, muchas veces no lo borra."
- **Dirección visual / B-roll:**
  - **0–3 s:** Profe Vale a cámara con gesto de advertencia tranquila, sosteniendo un borrador de pizarrón.
  - **3–18 s:** Fotografía editorial 35 mm del pizarrón en el patio con rastros tenues de tiza borrada a medias bajo luz de mañana.
  - **18–34 s:** Placa animada limpia en colores ProfeVale con los datos del estudio: `39,4 % – 64,7 %` de exposición de datos restringidos y `67 %` de reutilización tras confirmar borrado.
  - **34–45 s:** Profe Vale cerrando a cámara con regla práctica de cuidado.
- **Textos en pantalla (overlays):**
  - `0–3 s`: **¿La IA realmente «olvida»?**
  - `7–17 s`: **Modo incógnito · Olvidar · Omitir**
  - `18–33 s`: **Hasta 64,7 % de filtración · 67 % reutilizado en formularios**
  - `35–45 s`: **No subas datos sensibles · profevale.com.ar/articulos**
- **Guion hablado (45 segundos):**
  "¿Alguna vez le escribiste a un chatbot «olvidate de este dato» y te respondió «listo»? Una evaluación publicada en diciembre de 2026 probó si eso funciona de verdad en los sistemas más usados. El resultado sorprende: ninguno cumplió de forma confiable al pedir modo incógnito, borrado u omisión temporal. En promedio, los chatbots evaluados expusieron información restringida entre el treinta y nueve coma cuatro y el sesenta y cuatro coma siete por ciento de las veces, y en una prueba de formularios reutilizaron el sesenta y siete por ciento de los campos tras confirmar el borrado. Regla de oro: lo que no querés que quede, no lo escribas. Más detalles en profevale punto com punto ar."
