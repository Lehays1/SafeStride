# SafeStride Web

Sitio web del proyecto SafeStride: páginas informativas, un explorador de mapa de Puerto Rico y un prototipo móvil navegable.

## Estructura

| Ruta | Contenido |
|---|---|
| `index.html`, `proyecto.html`, `guia.html`, `mapa.html`, `contactos.html` | Las cinco páginas principales |
| `Style.css`, `Java.js` | Estilos y script compartidos |
| `mapa-lib/` | Explorador del mapa (`explorar.html`, `mapa.css`, `mapa.js`, `municipios.js`) y Leaflet local en `vendor/` |
| `movil/` | Prototipo móvil (`Prototipo.html`), recorrido en video y subtítulos |
| `recursos/` | Logo y rutas en SVG |
| `Validacion.txt` | Informe de pruebas y validación |

## Validación

Fecha: 1 de diciembre de 2026.

**HTML**
- Las páginas HTML se revisaron con el Nu Html Checker del W3C (https://validator.w3.org/nu/, vnu 26.11.28) y con una revisión local de estructura: doctype, `lang`, `charset`, `title`, etiquetas abiertas y cerradas, `id` duplicados, referencias ARIA, imágenes con `alt` y enlaces o anclas locales.
- La revisión local no encontró errores en `index.html`, `proyecto.html`, `guia.html`, `mapa.html`, `contactos.html` ni `movil/Prototipo.html`.
- En `mapa-lib/explorar.html`, el único error del Nu Html Checker (`aria-label` en un `div` sin `role`) quedó corregido con `role="region"`. Los avisos restantes son informativos: barras finales en elementos void y ausencia de `h1`, porque la página se carga dentro de un iframe en `mapa.html`.

**CSS y JavaScript**
- `Style.css`, `mapa-lib/mapa.css` y `movil/prototipo.css` se comprobaron con el servicio de lenguaje CSS de Visual Studio Code: 0 errores y 0 advertencias.
- Los cinco archivos JavaScript del proyecto pasan la comprobación de sintaxis.

**Fuera del alcance de la validación**
- `mapa-lib/vendor/` (Leaflet) es código de terceros y no se modifica. Su CSS incluye reglas heredadas de Internet Explorer, como `behavior`, que un validador estricto reporta.
- Los archivos `.js` y `.css` no se validan con el validador de HTML.

## Cómo abrirlo

Abre `index.html` con doble clic o con cualquier servidor estático. No requiere instalación ni conexión: el mapa usa Leaflet local y no carga mosaicos externos.
