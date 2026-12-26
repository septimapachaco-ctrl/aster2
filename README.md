# Agencia Aster — web (estilo fusión)

Sitio estático (HTML + CSS + JS, sin dependencias). Abrí `index.html` en el navegador o publicalo en cualquier hosting estático (GitHub Pages, Netlify, Vercel).

## Estilo fusión
Combina el estilo claro original con el tema "Producción":
- **Secciones claras** (blancas): marcas, problemas, proceso, equipo, testimonios, blog y el texto de las notas.
- **Secciones oscuras** (`class="is-dark"`): inicio, servicios, diferencial, proyectos, preguntas frecuentes y cierre. Son transparentes y dejan ver el fondo fijo con el dron y el equipo de grabación (`assets/bg-produccion.svg`), con recuadros de vidrio.
- **Luces LED y animaciones** en toda la página: bordes de luz en los recuadros, líneas que cruzan cada sección, rieles laterales, barra de progreso, dron animado en el inicio.

Para cambiar una sección de clara a oscura (o al revés), agregale o quitale la clase `is-dark`.

Archivos: `styles.css` (base), `fusion.css` (fusión de estilos), `main.js` (menú, WhatsApp, animaciones de entrada), `fx.js` (fondo fijo y luces LED).

## Tipografías y colores
Bricolage Grotesque (condensed para títulos), Ms Madi (acentos). Paleta: `#FFFFFF` · `#00E7FF` · `#00A3FF` · `#010978` · `#04044A`.

## WhatsApp
Todos los botones abren WhatsApp al +54 9 3873 64-4198. Se cambia en `WHATSAPP_NUMBER` dentro de `main.js`.

## Blog
Listado en `blog/index.html`; cada nota en `blog/nombre-de-la-nota/index.html`. Para sumar una, duplicá la carpeta de una nota, editá el contenido y agregá su tarjeta en `blog/index.html` (y en el bloque Blog de `index.html`).

## Reseñas de Google
Las tarjetas se generan desde `REVIEWS` en `main.js` (texto, estrellas y nombre). El botón "Ver todas nuestras reseñas en Google" usa `GOOGLE_REVIEWS_URL`: reemplazarlo por el link del Perfil de Empresa de Aster.

## Pendiente de completar con contenido real
- Logos de marcas (hoy se muestran los nombres en texto). Conviene reemplazar los logos recortados de `assets/` por los SVG originales.
- Imágenes del caso Abasto El Moro (frame de video en carnicería, post de Meta Ads, foto de distribuidora o atención).
- Segundo caso (diseño web): definir Formar o Sinergia y completar sus datos.
- Foto de Gabriel Cortez en la sección de equipo (las demás ya están en `assets/`, con prefijo `Nali-`), reseñas reales de Google y link al perfil.
- Imágenes de las notas del blog (la imagen recomendada está como comentario en cada nota).
