# ARB Oficina Técnica — web terminada

Web de una sola página, centrada en tres preguntas: quién es Antonio Rodríguez Benítez, qué tipo de trabajo puede asumir y qué proyectos acreditan esa experiencia.

## Web publicada

La web se despliega automáticamente en GitHub Pages desde la rama `main`:

**https://francandon.github.io/arbtecnico/**

Cada cambio enviado a `main` ejecuta el workflow `.github/workflows/deploy-pages.yml`.

## Archivos principales

- `index.html`: estructura y contenido de la página.
- `styles.css`: diseño adaptable a ordenador, tableta y móvil.
- `script.js`: menú móvil y galerías de proyectos.
- `assets/images/`: imágenes optimizadas en WebP.
- `CONTENIDO-Y-DECISIONES.md`: selección de proyectos, enfoque editorial y textos.

## Publicación en GitHub Pages

1. Abre `Settings > Pages` en el repositorio.
2. En `Build and deployment`, selecciona `GitHub Actions`.
3. Envía los cambios a la rama `main`.
4. Comprueba el workflow `Deploy ARB to GitHub Pages` en la pestaña `Actions`.

No necesita librerías externas, bases de datos, fuentes remotas, analítica ni cookies. Los botones de contacto abren teléfono, email y WhatsApp directamente.

## Uso en WordPress / Elementor

Se incluye también un ZIP separado con un tema de WordPress instalable. Esa es la vía más directa para conservar WordPress sin reconstruir manualmente cada sección en Elementor.

Si se prefiere mantener Astra y Elementor, la web puede utilizarse como maqueta de referencia: se crean las mismas secciones, se copian los textos de `CONTENIDO-Y-DECISIONES.md` y se suben las imágenes optimizadas. El formulario existente de WPForms puede colocarse debajo de los datos de contacto, aunque los accesos directos a WhatsApp, teléfono y email ya cubren la conversión principal.

## Datos que conviene revisar antes de publicar

- Confirmar que el ámbito geográfico deseado es Cádiz o ampliarlo en el texto.
- Confirmar la denominación definitiva de cada proyecto.
- Confirmar que puede publicarse la cifra aproximada del Colegio Casa de la Virgen y la referencia a equipos de hasta 50 personas.
- Sustituir el retrato actual si se dispone de una fotografía profesional más reciente.

## Rendimiento y accesibilidad

- Imágenes comprimidas en WebP.
- Carga diferida para las fotografías que no aparecen al inicio.
- Navegación por teclado, textos alternativos y reducción de movimiento.
- Galerías sin dependencias externas.
- Diseño específico para móvil con accesos fijos a llamada y WhatsApp.
