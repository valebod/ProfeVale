---
article_id: "ART-023"
status: "draft"
title: "La huella invisible de la nube: cuánta energía consume entrenar la inteligencia artificial"
slug: "huella-invisible-nube-energia-entrenamiento-ia"
date: "2026-12-06"
category: "filosofia-y-sociedad"
tags: ["ambiente", "energía", "huella de carbono", "centros de datos", "arXiv"]
read_time: "3 min"
summary: "El estudio pionero de Emma Strubell, Ananya Ganesh y Andrew McCallum demostró que la «nube» de la inteligencia artificial no es etérea: entrenar y ajustar un solo modelo grande puede emitir casi cinco veces el CO2 de toda la vida útil de un auto."
source_url: "https://arxiv.org/abs/1906.02243"
source_doi: "arXiv:1906.02243"
source_title: "Energy and Policy Considerations for Deep Learning in NLP"
source_citation: "Strubell, E., Ganesh, A., & McCallum, A. (2019). Energy and Policy Considerations for Deep Learning in NLP. Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics (ACL 2019). arXiv:1906.02243."
image: "img/huella-invisible-nube-energia-entrenamiento-ia.jpg"
image_alt: "Fotografía editorial en luz natural del atardecer mostrando cables eléctricos y una subestación sobria bajo un cielo con nubes reales en las afueras de una ciudad, contrastando con árboles verdes y una vivienda sencilla en primer plano."
has_widget: true
nano_banana_style: "editorial-35mm"
nano_banana_prompt: "Editorial 35mm photograph shot on Kodak Portra 400, golden late-afternoon light looking across a quiet suburban meadow with green trees and a modest brick home toward distant power lines and a clean modern industrial data-center building beneath real sunlit white clouds in a deep blue sky. Subtle visual contrast between the poetic idea of clouds and real physical electrical infrastructure. Natural film grain, warm cream, deep ocean blue, muted terracotta, and olive green palette. No futuristic neon, no glowing servers, no text."
---

## [hook] Le decimos «la nube», pero tiene cables, medidores eléctricos y enfriamiento real

Cuando guardamos fotos o le hacemos una pregunta a un asistente de inteligencia artificial, solemos imaginar algo liviano que flota en el aire, como vapor de agua o ropa colgada al viento. La palabra «nube» es tan amable que nos hace olvidar el cuarto de máquinas.

Sin embargo, detrás de cada respuesta instantánea en tu teléfono hay galpones enormes repletos de computadoras encendidas día y noche, alimentadas por redes eléctricas concretas y sostenidas por sistemas continuos de refrigeración que consumen energía y agua para que los procesadores no se recalienten. En 2019, un equipo universitario decidió hacer algo que casi nadie había hecho hasta entonces: mirar el medidor de luz de la inteligencia artificial y traducirlo a comparaciones que cualquier familia pueda entender.

## [breakdown] Qué midió el estudio pionero de Strubell, Ganesh y McCallum, en palabras simples

En el artículo académico *Energy and Policy Considerations for Deep Learning in NLP* (presentado en el congreso ACL 2019 y publicado en arXiv como `arXiv:1906.02243`), los investigadores **Emma Strubell, Ananya Ganesh y Andrew McCallum**, de la Universidad de Massachusetts Amherst, cuantificaron cuánta electricidad, cuántas emisiones de dióxido de carbono equivalente (CO₂e) y cuánto costo en cómputo en la nube demanda entrenar y ajustar modelos modernos de procesamiento del lenguaje.

Para que los números no quedaran abstractos, los autores los compararon con referencias cotidianas en la Tabla 1 del estudio. Un vuelo ida y vuelta en avión de Nueva York a San Francisco por pasajero representa unas **1.984 libras de CO₂** (alrededor de 900 kilos), y un solo entrenamiento aislado de un modelo como BERT-base genera unas **1.438 libras** (unos 652 kilos). La huella anual promedio de una persona en el mundo ronda las **11.023 libras** (cerca de 5 toneladas), y toda la vida útil completa de un automóvil promedio —incluida su fabricación y el combustible que quema hasta que deja de circular— equivale a unas **126.000 libras** (alrededor de 57 toneladas).

El salto impresiona cuando se mira lo que realmente ocurre durante la investigación y el ajuste intensivo. Entrenar un modelo Transformer aplicando búsqueda automática de arquitectura (*Neural Architecture Search*, una técnica que entrena miles de variantes de prueba para exprimir décimas extra de precisión) alcanzó unas **626.155 libras de CO₂e** (cerca de 284 toneladas): casi **cinco veces las emisiones de toda la vida útil de un auto**.

Frente a esa carrera por modelos cada vez más grandes, los autores no piden apagar la tecnología, sino cambiar las reglas del juego con tres propuestas concretas: **informar siempre el tiempo de entrenamiento, el hardware usado y el consumo energético** en cada estudio científico; **premiar algoritmos y equipos más eficientes** en lugar de apostar solo a la fuerza bruta por mejoras mínimas; y **crear infraestructura pública compartida** para que universidades y grupos con menos presupuesto no queden afuera de la ciencia frente a las grandes corporaciones.

## [widget] Comparación verificada de emisiones de CO2 (Strubell et al., 2019)

```json
{
  "type": "chartjs",
  "title": "La huella invisible en escala cotidiana: emisiones estimadas de CO2e",
  "subtitle": "Valores de la Tabla 1 de Strubell, Ganesh & McCallum (2019), expresados en libras de CO2 equivalente (con aproximación en toneladas en la tabla).",
  "ariaLabel": "Gráfico de barras horizontales comparando las emisiones estimadas en libras de CO2e según Strubell et al. (2019): entrenamiento único de BERT-base (1.438 lb), vuelo ida y vuelta Nueva York-San Francisco por pasajero (1.984 lb), huella anual promedio de una persona (11.023 lb), vida útil completa de un auto promedio (126.000 lb) y entrenamiento de un Transformer con búsqueda automática de arquitectura NAS (626.155 lb).",
  "caption": "Mientras un entrenamiento aislado equivale a menos que un vuelo largo, la búsqueda exhaustiva de arquitecturas multiplica las emisiones hasta casi cinco autos completos.",
  "sourceNote": "Strubell, Ganesh & McCallum (2019) · Energy and Policy Considerations for Deep Learning in NLP (arXiv:1906.02243, Tabla 1)",
  "tableHeaders": ["Actividad o entrenamiento medido", "Libras de CO2e (paper)", "Equivalencia aproximada"],
  "tableRows": [
    { "label": "Entrenamiento único de BERT-base", "values": ["1.438 lb", "~0,65 toneladas"] },
    { "label": "Vuelo ida y vuelta NY–San Francisco (1 pasajero)", "values": ["1.984 lb", "~0,90 toneladas"] },
    { "label": "Huella anual promedio de una persona", "values": ["11.023 lb", "~5,0 toneladas"] },
    { "label": "Vida útil completa de 1 auto (fabricación + combustible)", "values": ["126.000 lb", "~57,2 toneladas"] },
    { "label": "Transformer con búsqueda automática de arquitectura (NAS)", "values": ["626.155 lb", "~284 toneladas (~5 autos)"] }
  ],
  "chart": {
    "type": "bar",
    "data": {
      "labels": [
        "BERT-base (1 entrenamiento)",
        "Vuelo NY–SF (1 pasajero)",
        "1 persona (1 año)",
        "1 auto (vida útil completa)",
        "Transformer con NAS"
      ],
      "datasets": [
        {
          "label": "Libras de CO2e",
          "data": [1438, 1984, 11023, 126000, 626155],
          "backgroundColor": [
            "#75A90F",
            "#23AEDD",
            "#005388",
            "#EE6E0B",
            "#B91C1C"
          ],
          "borderRadius": 8,
          "maxBarThickness": 42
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

## [humanistic] Cuidar la casa común también incluye nuestras pantallas

En casa aprendimos hace años a apagar la luz cuando salimos de una habitación y a no dejar correr la canilla sin motivo. Con la inteligencia artificial todavía nos falta desarrollar esa misma conciencia material, porque los servidores están lejos y nadie nos manda a fin de mes la factura ambiental de cada entrenamiento gigante.

Recordar que lo digital forma parte de la naturaleza —y consume electricidad, materiales y refrigeración reales— nos ayuda a usar la tecnología con sobriedad y sentido común. No se trata de culpa individual, sino de ciudadanía informada: exigir transparencia energética a las plataformas, valorar soluciones eficientes antes que gigantes desmedidos y cuidar juntos la casa común que vamos a dejar a quienes vienen detrás.

## [transparency] Referencia verificada y transparencia

- **Nota elaborada con asistencia de Inteligencia Artificial.**
- **Imagen ilustrativa generada con Nano Banana Pro en Antigravity.**
- **Cita completa:** Strubell, E., Ganesh, A., & McCallum, A. (2019). *Energy and Policy Considerations for Deep Learning in NLP*. Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics (ACL 2019). Disponible en [arXiv:1906.02243](https://arxiv.org/abs/1906.02243).

## [elevenlabs] Guion de Podcast / Voz para ElevenLabs (~2 minutos)

[tono cálido, reflexivo y claro, ritmo pausado de conversación de sobremesa]

Hola, soy Profe Vale. [pausa 0.6s] ¿Alguna vez te pusiste a pensar por qué le decimos «la nube» a internet y a la inteligencia artificial? [pausa 0.6s] Suena tan liviano, como si nuestros mensajes flotaran en el aire sin pesar nada. [pausa 0.7s] Pero detrás de esa palabra poética hay edificios enormes llenos de computadoras prendidas todo el día, cables, redes eléctricas y sistemas de enfriamiento reales.

[pausa 0.8s] En dos mil diecinueve, tres investigadores de la Universidad de Massachusetts —Emma Strubell (pronunciado "Éma Strúbel"), Ananya Ganesh y Andrew McCallum— publicaron un estudio pionero en el repositorio arXiv (pronunciado "Árkaiv") para ponerle números concretos a esa factura invisible.

[pausa 0.7s] Mirá las comparaciones que armaron para que todos podamos imaginarlo. [pausa 0.6s] Un solo entrenamiento básico de un modelo de lenguaje como BERT (pronunciado "Bert") genera cerca de mil cuatrocientas treinta y ocho libras de dióxido de carbono, algo menos que un vuelo de ida y vuelta entre Nueva York y San Francisco. [pausa 0.7s] Pero cuando se buscan arquitecturas nuevas probando miles de variantes —una técnica llamada *Neural Architecture Search*— las emisiones saltaron a seiscientas veintiséis mil ciento cincuenta y cinco libras de dióxido de carbono: unas doscientas ochenta y cuatro toneladas, casi cinco veces toda la vida útil de un auto, sumando su fabricación y todo el combustible que usa.

[pausa 0.8s] Los autores no proponen renunciar a la ciencia, sino usarla con responsabilidad: transparentar el consumo energético de cada modelo, premiar la eficiencia por encima del tamaño desmedido y garantizar acceso público para que las universidades también puedan investigar.

[pausa 0.7s] Así como en casa apagamos la luz al salir de una habitación, pedir transparencia ambiental a la inteligencia artificial también es cuidar nuestra casa común. [pausa 0.6s] Podés ver el gráfico comparativo y el estudio original en profevale punto com punto ar, barra artículos. [pausa 0.5s] Hasta pronto.

## [reel] Guion de Social Reel (45 segundos · Instagram / Facebook / YouTube Shorts)

- **Gancho (0–3 s):** "Le decimos «la nube», pero entrenar una IA puede contaminar como cinco autos."
- **Dirección visual / B-roll:**
  - **0–3 s:** Plano medio de Profe Vale mirando a cámara junto a una ventana con luz cálida y cielo con nubes detrás.
  - **3–18 s:** Gráfico de barras animado sobre fondo crema `#FAF7F2` comparando `1 vuelo NY–SF (~0,9 t)`, `1 auto toda su vida (~57 t)` en naranja `#EE6E0B` y `1 modelo con búsqueda NAS (~284 t)` en rojo `#B91C1C`.
  - **18–32 s:** B-roll sereno de tendido eléctrico y paisaje natural; placa en verde `#75A90F` con las 3 propuestas: "Transparentar consumo · Premiar eficiencia · Ciencia abierta".
  - **32–45 s:** Vuelta a Profe Vale cerrando con calma e invitando a leer la nota completa.
- **Textos en pantalla (overlays):**
  - `0–3 s`: **La nube tiene cables y medidor de luz**
  - `6–18 s`: **1 entrenamiento con NAS = ~284 t de CO2 (casi 5 autos)** *(Strubell et al., 2019)*
  - `19–32 s`: **Más eficiencia y transparencia energética en la IA**
  - `35–45 s`: **Cuidar la casa común · profevale.com.ar/articulos**
- **Guion hablado (45 segundos):**
  "Le decimos «la nube», pero entrenar inteligencia artificial puede contaminar casi como cinco autos juntos. En un estudio pionero de la Universidad de Massachusetts, Emma Strubell y su equipo midieron el costo eléctrico y ambiental de entrenar modelos de lenguaje. Mientras un entrenamiento único emite menos que un vuelo largo, probar miles de variantes para exprimir un poquito más de precisión llegó a seiscientas veintiséis mil libras de dióxido de carbono: unas doscientas ochenta y cuatro toneladas, casi cinco veces la vida útil completa de un automóvil. La solución no es miedo, sino exigencia ciudadana: transparencia energética y modelos más eficientes. Leé el estudio explicado en profevale punto com punto ar."
