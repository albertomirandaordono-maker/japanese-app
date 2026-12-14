# Dojo · 日本語道場

App personal (web para el iPhone) para aprender japonés desde cero hasta el **JLPT N5**, con un viaje por Japón en 10 etapas y rangos de dojo (de 10.º kyu a 1.er dan).

- **Etapas 1–4** (Tokio, Kamakura, Hakone, Nagoya): hiragana, katakana, presentarse, números, precios y hora.
- **Kana paso a paso**: al principio 1 o 2 caracteres por lección (luego 2 o 3). Cada lección empieza con una explicación; cada kana tiene ficha con cómo suena, truco visual, palabra de ejemplo y trazo, y se practica nada más verlo; al final, resumen y reto. Antes del primer kana: cápsulas sobre la escritura, cómo memorizar y cómo suena el japonés; cada kana nuevo sale 5 veces (verlo, oírlo, elegirlo) junto a otros ya aprendidos. Tras cada pareja de lecciones, una lectura de palabras reales escritas solo con lo que ya conoces, y cada pocas filas un repaso de todo. Cápsulas «Cómo funciona» explican la escritura, las comillas ゛゜, las sílabas pegadas y la lógica de la frase.
- Vocabulario en tandas de 6 palabras y kanji de 5 en 5.
- **Etapas 5–10** (Kioto, Nara, Osaka, Hiroshima, Fukuoka, Monte Fuji): verbos en ます, partículas y lugares, adjetivos, forma て, pasado y deseos, contadores. El jefe del Fuji es un simulacro del N5 con preguntas de todo el viaje.
- Cada etapa incluye vocabulario, kanji, gramática, conversaciones y una cápsula de cultura con su amuleto.
- Repaso espaciado, práctica libre, escritura con el dedo y el jefe de fin de semana.
- Con la clave de GitHub de Daily Score: los minutos de japonés llegan a Daily Score (`data/entrada/` de daily-score-datos) y el progreso se guarda en `data/japones.json`.

Archivos: `index.html` (pantallas y estilos), `app.js` (lógica), `content.js` (contenido), `sw.js` (funciona sin conexión; sube `V` en cada cambio).
Iconos: `tools/fuji.py` dibuja el logo y `node tools/make_icons.js` genera los PNG.
