# EXCITE-MENT — Tablero Visual Adaptativo & Weekly Wrapped

Aplicación web estática tipo Pinterest diseñada para desplegarse directamente en **GitHub Pages** sin necesidad de Node.js, bundlers ni instalaciones adicionales.

## Características principales

1. **Tablero Masonry tipo Pinterest (`index.html` + `styles.css`)**:
   - Cuadrícula visual responsiva con cálculo dinámico de afinidad (`% para ti`), búsqueda instantánea, filtros por categoría, guardado de ideas y creación de nuevos pines.
   - Ilustraciones vectoriales generativas integradas (100% autocontenidas, sin enlaces rotos).

2. **Motor de Color Dinámico Dual**:
   - **Modo Adaptativo Automático**: A medida que exploras, guardas o creas pines, toda la paleta de colores de la aplicación muta automáticamente hacia tu estética dominante.
   - **Modo Independiente**: Puedes desactivar el modo automático o pulsar cualquiera de los 6 selectores de atmósfera (`Minimal Sand`, `Botanical Sage`, `Cyber Electric`, `Editorial Noir`, `Terracotta Studio`, `Pastel Dream`) para cambiar el color de la app independientemente de tus gustos guardados.

3. **Weekly Wrapped de Identidad (Físico + Personalidad)**:
   - Reporte semanal interactivo de 3 pantallas que cruza tu actividad de la semana con tu **colorimetría natural (subtono y contraste)**, **silueta/complexión** y **tipo de personalidad** para recomendarte qué estilos, cortes y paletas armonizan mejor contigo.

## Cómo subir y publicar en GitHub Pages

1. Descomprime este archivo `.zip`.
2. Sube todos los archivos (`index.html`, `styles.css`, `data.js`, `app.js`, `.nojekyll`, `README.md`) a la raíz de un repositorio en GitHub.
3. En tu repositorio, ve a **Settings → Pages**.
4. En **Build and deployment → Source**, selecciona **Deploy from a branch**, elige la rama `main` y la carpeta `/ (root)`, y haz clic en **Save**.
5. En unos segundos tendrás tu aplicación publicada y lista para usar.
