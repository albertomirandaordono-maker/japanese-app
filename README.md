# Dojo · 日本語道場

App personal (web para el iPhone) para aprender japonés desde cero hasta el **JLPT N5**, con un viaje por Japón en 10 etapas y rangos de dojo (de 10.º kyu a 1.er dan).

- **Etapas 1–4** (Tokio, Kamakura, Hakone, Nagoya): hiragana, katakana, presentarse, números, precios y hora. Incluyen vocabulario, kanji, gramática, conversaciones y cultura.
- **Etapas 5–10**: llegarán en próximas versiones.
- Repaso espaciado, práctica libre, escritura con el dedo y el jefe de fin de semana.
- Con la clave de GitHub de Daily Score: los minutos de japonés llegan a Daily Score (`data/entrada/` de daily-score-datos) y el progreso se guarda en `data/japones.json`.

Archivos: `index.html` (pantallas y estilos), `app.js` (lógica), `content.js` (contenido), `sw.js` (funciona sin conexión; sube `V` en cada cambio).
Iconos: `tools/fuji.py` dibuja el logo y `node tools/make_icons.js` genera los PNG.
