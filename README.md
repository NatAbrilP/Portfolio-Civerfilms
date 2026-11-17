# Carlos Ponteprimo — Portfolio de Fotografía

Sitio web profesional para el fotógrafo Carlos Ponteprimo. Un portfolio visual con estética editorial, modo oscuro minimalista y una galería dinámica que se alimenta automáticamente de las fotografías guardadas en `public/images/`.

## Características principales

- Galería tipo revista con grilla responsive y composición adaptativa.
- Filtros dinámicos por categoría: Mix, Books, Arquitectura, Paisajes, Mascotas, Naturaleza, Publicidad y Arte Editado.
- Vista Mix inicial con 10 fotografías en escritorio y 6 en móvil, con carga incremental de 10 en 10.
- Lightbox accesible construido con `<dialog>` nativo, sin dependencias externas.
- Imágenes en formato WebP con carga diferida (`loading="lazy"` y `decoding="async"`).
- Imagen principal del Hero con carga prioritaria (`loading="eager"` y `fetchpriority="high"`).
- Dimensiones reales leídas automáticamente para reservar espacio y evitar CLS.
- Placeholder visual oscuro (`#141414`) mientras se descargan las fotografías.
- Animaciones de aparición con respeto por `prefers-reduced-motion`.
- Header responsive con menú móvil, navegación accesible y scroll optimizado.
- Tipografías locales Cormorant Garamond y Manrope, sin llamadas a servicios externos.

## Tecnologías

- React 19
- Vite 8
- CSS moderno
- Node.js 20.19 o superior (o 22.12 o superior)

## Estructura del proyecto

```text
.
├── public/
│   ├── favicon.svg
│   ├── fonts/                    # Tipografías locales en WOFF2
│   └── images/                   # Fotografías en WebP
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Approach.jsx
│   │   ├── Contact.jsx
│   │   ├── Feature.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Icons.jsx
│   │   ├── Reveal.jsx
│   │   └── Work.jsx
│   ├── App.jsx
│   ├── data.js                   # Navegación, filtros, enfoque y contacto
│   ├── gallery.js                # Metadatos y categorización de la galería
│   ├── index.css
│   └── main.jsx
├── index.html
├── vite.config.js                # Plugin que escanea public/images
├── package.json
├── .gitignore
└── README.md
```

## Cómo ejecutar el proyecto en local

1. Instalar las dependencias:

   ```bash
   npm install
   ```

2. Iniciar el servidor de desarrollo:

   ```bash
   npm run dev
   ```

3. Abrir la URL que muestra la terminal, normalmente `http://localhost:5173`.

## Build de producción

```bash
npm run build
```

El resultado se genera en `dist/`.

Para revisar el build en local:

```bash
npm run preview
```

## Despliegue

### Netlify

- Build command: `npm run build`
- Publish directory: `dist`

### Vercel

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

También se puede desplegar en GitHub Pages, Cloudflare Pages o cualquier hosting estático publicando el contenido de `dist/`.

## Cómo agregar o actualizar fotografías

La galería no usa una lista manual de imágenes. El plugin definido en `vite.config.js` escanea `public/images/`, lee las dimensiones de cada archivo y las expone automáticamente a la aplicación.

### 1. Preparar la imagen

- Formato requerido por la galería dinámica: WebP.
- Ancho recomendado para galería: hasta 2000 px.
- Calidad recomendada: 80–85.
- Mantener nombres claros y sin caracteres problemáticos.
- Evitar nombres duplicados: si al exportar aparece un archivo como `foto (1).webp`, renombrarlo o reemplazar el anterior antes de copiarlo.

### 2. Copiar el archivo

Guardar la fotografía dentro de `public/images/`. Por ejemplo:

```text
public/images/Paisajes (13).webp
public/images/Animales (30).webp
public/images/Modelos (11).webp
```

Con el servidor de desarrollo activo, la galería se actualiza automáticamente al agregar o quitar archivos.

### 3. Categorías automáticas

La categoría se deduce del nombre del archivo:

| Prefijo del archivo   | Categoría    |
| --------------------- | ------------ |
| `Modelos`             | Books        |
| `Arquitectura`        | Arquitectura |
| `Paisajes`            | Paisajes     |
| `Animales` (mascotas) | Mascotas     |
| `Animales` (fauna)    | Naturaleza   |
| `Publicidad`          | Publicidad   |
| `Arte editado`        | Arte Editado |

Dentro de `Animales` conviven mascotas y fauna. Las imágenes de fauna se listan en `NATURE_ANIMALS` (`src/gallery.js`); el resto se asigna a Mascotas.

Para casos especiales, editar `CATEGORY_OVERRIDES` en `src/gallery.js`. Las cuatro imágenes que conservan el prefijo `Paisajes y editadas` están asignadas manualmente según su contenido.

Los títulos se generan con el prefijo y el número del archivo. Para personalizar un título, agregarlo en `TITLE_OVERRIDES` dentro del mismo archivo.

### 4. Imágenes especiales

- Hero principal: `src/components/Hero.jsx`.
- Imagen secundaria del Hero: `src/components/Hero.jsx`.
- Imagen destacada: `src/components/Feature.jsx`.
- Retrato de Sobre mí: `src/components/About.jsx`.
- Miniaturas de Enfoque: `src/data.js`.

Si se cambia la imagen principal del Hero, actualizar también el `preload` y la etiqueta `og:image` en `index.html`.

## Rendimiento y accesibilidad

- Las fotografías de la galería usan carga diferida y decodificación asíncrona; las primeras 3 se cargan con prioridad alta.
- Las imágenes WebP de `public/images/` están redimensionadas a un máximo de 2000 px y comprimidas para reducir el peso total del sitio.
- La vista Mix monta 10 imágenes en escritorio y 6 en móvil (menos de 768px); cada clic en "+10 más" agrega el siguiente lote de 10 fotografías.
- Las dimensiones reales se leen en build/dev para reservar el espacio y evitar saltos de layout.
- El lightbox carga la imagen ampliada solo al abrirse.
- Los botones de filtro, las imágenes y el lightbox incluyen etiquetas accesibles.
- La navegación por teclado funciona con `Tab`, `Enter`, `Space` y `Escape`.
- El sitio respeta la preferencia de movimiento reducido del sistema.

## Mantenimiento recomendado

- Evitar duplicados o archivos JPG antiguos dentro de `public/images/`.
- Usar nombres consistentes para que la categorización automática siga funcionando.
- Revisar el peso de las imágenes antes de publicar; para Hero y portadas conviene mantener archivos livianos.
- Ejecutar `npm run build` antes de cada despliegue.
