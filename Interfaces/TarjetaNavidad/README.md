# Felicitación navideña · IES Enrique Tierno Galván

**Tarjeta digital interactiva para felicitar las fiestas a la comunidad educativa.**
Proyecto del módulo de Diseño de Interfaces Web (2º DAW), curso 2026/2027.

- **Autoría:** `SihaoLi`
- **Centro:** IES Enrique Tierno Galván · Madrid
- **Tecnologías:** HTML5, CSS3 y un archivo pequeño de JavaScript opcional.
- **Recursos externos:** un vídeo y una grabación musical de dominio público (CC0 y USAF Band), y dos imágenes del centro (escudo y foto de la comunidad). El resto (SVG, iconos y código) es propio.

---

## Vistas previas

**Portada (escritorio)**

![Portada](preview/escritorio.png)

**Interior**

![Interior](preview/interior.png)

**Móvil**

![Móvil](preview/movil.png)

---

## 1. Cómo abrirla

Se puede abrir el archivo `index.html` con doble clic. Para servirla en local:

```bash
python -m http.server 8000
```

Después, abre <http://localhost:8000/>.

- **Con el ratón:** haz clic en cualquier parte de la portada o en **Abrir la tarjeta**.
- **Con el teclado:** tabula hasta la tarjeta y pulsa **Espacio**.
- Para volver, pulsa **Volver a la portada**.

### Enlaces del dorso

- **Web del centro:** <https://site.educa.madrid.org/ies.tiernogalvan.madrid/>
- **GitHub del proyecto:** <https://github.com/Tisoli/DAW2/tree/main/Interfaces/TarjetaNavidad>
  (funcionará cuando la carpeta esté subida al repositorio; si cambias de rama, actualiza
  también la URL del HTML).
- **Correo:** enlace **Enviar por correo** en el pie. Si la página está publicada, el
  JavaScript añade la URL actual al mensaje.

---

## 2. Qué incluye

| Criterio del enunciado | Cómo se cumple |
| --- | --- |
| HTML5, CSS3 y JavaScript opcional | HTML semántico y CSS a mano. El JavaScript solo añade la URL al correo y controla la música. |
| Animaciones y transiciones | Vídeo de nieve de fondo, tarjeta que flota y giro 3D al abrirla. |
| Elementos interactivos | La tarjeta se abre y se cierra con un clic o con el teclado; botón de música; enlaces con hover y foco. |
| Diseño de interfaces | Paleta nocturna, tipografía con serifa para el título y una composición sencilla y responsive. |
| Identidad del centro | Escudo en la portada y foto de la comunidad en el dorso (pantallas grandes). |
| Música o efectos de sonido | Villancico inglés *We Wish You a Merry Christmas*, interpretado por Starlifter and Roots in Blue (USAF Band of Mid-America), en bucle y con un botón para activarlo o desactivarlo. |
| Diseño responsive | Una columna flexible, tamaños con `min()` y puntos de ruptura para móvil y escritorio. |
| Enlaces | Web del centro y repositorio de GitHub en el dorso de la tarjeta. |
| Compartir | Enlace **Enviar por correo** en el pie, con asunto y mensaje preparados. |
| Servidor local o Internet | Se puede abrir en local o publicar en GitHub Pages, Netlify o AWS S3. |
| Recursos y créditos | Fondo y música de dominio público; escudo y foto del centro; SVG, iconos y código propios. Créditos en el pie y en este README. |

---

## 3. Estructura de archivos

```
TarjetaNavidad/
├── index.html          → estructura y contenido
├── css/
│   └── tarjeta.css     → estilos, animaciones y responsive
├── js/
│   └── tarjeta.js      → enlace de correo y música
├── assets/
│   ├── favicon.svg     → icono de la pestaña
│   ├── icono-tierno.png → escudo del centro
│   ├── tierno-gente.jpg → foto de la comunidad educativa
│   ├── fondo-nieve.jpg → póster (fotograma del vídeo)
│   ├── fondo-nieve.webm → vídeo de nieve (CC0, en bucle)
│   └── musica-navidad.mp3 → villancico inglés (dominio público, en bucle)
├── preview/            → capturas de referencia
└── README.md           → esta memoria
```

---

## 4. Cómo está hecha

### 4.1 El giro 3D sin JavaScript

La tarjeta tiene dos caras y un contenedor con `transform-style: preserve-3d`. Una
casilla oculta (`#abrir`) guarda el estado y las etiquetas `<label for="abrir">`
cambian ese estado al pulsarlas. El CSS gira la tarjeta:

```css
#abrir:checked ~ .tarjeta .tarjeta__interior {
    transform: rotateY(180deg);
}
```

- `backface-visibility: hidden` evita que se vea el reverso de cada cara.
- `visibility` cambia a mitad del giro para que los enlaces de la cara oculta no
  reciban el foco del teclado.
- `perspective` en `.tarjeta` da profundidad al giro.

### 4.2 Fondo y nieve

- El fondo es un **vídeo** de nieve cayendo entre árboles: *Snow falling in Charlton MA*,
  de Peter Cooper Jr., **CC0**, descargado de Wikimedia Commons.
- Se reproduce en bucle, silenciado y sin controles con `autoplay muted loop playsinline`;
  se recorta con `object-fit: cover` para llenar la pantalla. Es un WebM de 1920 × 1080
  (1080p).
- El archivo `assets/fondo-nieve.jpg` es un **fotograma del mismo vídeo** y se usa como
  póster de respaldo si el navegador no puede reproducir el WebM.
- Una capa CSS (`.fondo::after`) oscurece el vídeo para que la tarjeta y los textos se
  lean bien.
- **Es un recurso ilustrativo: no es una grabación del IES Enrique Tierno Galván.**
- No hay capas CSS de nieve: la nieve que se ve es la del vídeo.

### 4.3 Responsive

- La tarjeta mide `min(90vw, 400px)`: se adapta al ancho del móvil sin pasarse.
- En pantallas de 720 px o más mide 420 × 540 px; a partir de 1400 px crece a
  500 × 640 px y a partir de 1800 px a 560 × 700 px.
- En móviles de menos de 380 px se reduce la altura y el título.
- En móviles de poca altura (menos de 700 px) la tarjeta baja a 460 px para que todo
  quepa en una pantalla.
- El vídeo se recorta con `object-fit: cover`, sin deformarse.

### 4.4 JavaScript

Hace dos cosas:

1. Si la página está publicada (`http` o `https`), añade la URL actual al enlace
   **Enviar por correo** del pie.
2. Enciende y apaga la música y actualiza `aria-pressed` y `aria-label`.

Sin JavaScript la tarjeta se abre igual, el enlace de correo funciona con el mensaje
fijo del HTML y los dos enlaces del dorso siguen funcionando; simplemente no aparece
el botón de música.

### 4.5 Música

- Es el villancico inglés **We Wish You a Merry Christmas**, interpretado por
  **Starlifter and Roots in Blue** de la United States Air Force Band of Mid-America.
  La grabación es una obra del Gobierno de EE. UU. y está en **dominio público**; se
  descargó de Wikimedia Commons.
- Dura algo más de dos minutos y se reproduce en bucle.
- Se guarda en `assets/musica-navidad.mp3` y se reproduce en bucle con un elemento
  `<audio>`.
- El botón **Música** de la cabecera solo enciende o apaga; el navegador no permite
  reproducir audio automáticamente, así que siempre empieza con un clic del usuario.
- El volumen se fija en el JavaScript (0,9) para que se oiga bien sin saturar.
- Al ser de dominio público se puede usar y publicar sin pedir permiso; aun así se
  incluye el crédito en este README y en el pie de página.

---

## 5. Accesibilidad

- HTML semántico (`header`, `main`, `section`, `article`, `footer`) y `lang="es"`.
- Enlace de salto y foco visible en todos los controles.
- La tarjeta se puede abrir con el teclado mediante la casilla oculta.
- Las caras ocultas usan `visibility: hidden`, así que sus enlaces no reciben foco.
- Se respeta `prefers-reduced-motion`: se oculta el vídeo y se ve el póster.
- Los enlaces del dorso tienen foco visible y `rel="noopener noreferrer"`.

---

## 6. Recursos y licencias

| Recurso | Origen | Licencia |
| --- | --- | --- |
| Vídeo de fondo | Peter Cooper Jr., Wikimedia Commons | CC0 |
| Póster y capa oscura | Fotograma del vídeo + CSS propio | CC0 / CC BY-NC-SA 4.0 |
| Escudo del centro | Web oficial del IES Enrique Tierno Galván | Uso educativo |
| Foto de la comunidad | Archivo del centro (proporcionada por el autor) | Uso educativo |
| Iconos de enlace (globo y código) y flecha | SVG propios + flecha Unicode | CC BY-NC-SA 4.0 |
| Música de fondo | *We Wish You a Merry Christmas*, Starlifter and Roots in Blue / USAF Band of Mid-America | Dominio público |
| Tipografías | Fuentes del sistema (Georgia, Segoe UI…) | Sin descarga externa |
| Código HTML, CSS y JS | Propio | CC BY-NC-SA 4.0 |

- **Fondo:** [Snow falling in Charlton MA](<https://commons.wikimedia.org/wiki/File:Snow_falling_in_Charlton_MA_2025-12-14.webm>),
  de Peter Cooper Jr., **CC0**. Se usa como vídeo de fondo; el póster es un fotograma
  del mismo vídeo. **No es una grabación del IES.**
- **Música:** [We Wish You a Merry Christmas](<https://commons.wikimedia.org/wiki/File:We_Wish_You_a_Merry_Christmas_(2020)_-_Starlifter_and_Roots_in_Blue_-_United_States_Air_Force_Band_of_Mid-America.mp3>),
  de Starlifter and Roots in Blue / United States Air Force Band of Mid-America,
  **dominio público**.
- **Escudo:** [icono del profesor Tierno](<https://site.educa.madrid.org/ies.tiernogalvan.madrid/wp-content/uploads/ies.tiernogalvan.madrid/2022/05/icono-profesor-tierno-sombra.png>),
  de la web oficial del centro; se usa con fines educativos.
- **Foto de la comunidad:** `tierno-gente.jpg`, imagen del centro proporcionada por el
  autor; se usa con fines educativos.
- Los iconos y el código son propios; el fondo y la música son de dominio público y no
  requieren permiso, aunque se acreditan igualmente.
- La licencia propuesta es **CC BY-NC-SA 4.0**
  (<https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es>) para el código y los
  recursos propios, por ser un trabajo escolar sin ánimo de lucro.

---

## 7. Publicación

### GitHub Pages

1. Sube la carpeta `TarjetaNavidad/` a un repositorio.
2. Entra en **Settings → Pages**.
3. Elige **Deploy from a branch**, la rama `main` y la carpeta `/ (root)`.
4. La tarjeta quedará en `https://TU-USUARIO.github.io/TU-REPO/`.

### Netlify

Arrastra la carpeta `TarjetaNavidad/` a <https://app.netlify.com/drop>.

### AWS S3

1. Crea un bucket y activa **Static website hosting** con `index.html`.
2. Sube `index.html`, `css/`, `js/`, `assets/` y `preview/`.
3. Da permiso de lectura pública a los objetos.
4. Si quieres HTTPS, pon CloudFront delante del bucket.

---

## 8. Pruebas realizadas

- **Navegador:** Chrome/Edge (Chromium) en escritorio y emulación móvil.
- **Tamaños:** 360 × 640, 390 × 844, 1366 × 768 y 1440 × 900.
- **Comprobado:**
  - El clic en la portada abre la tarjeta.
  - El botón **Volver a la portada** la cierra.
  - Los dos enlaces del dorso apuntan a la web del centro y al repositorio de GitHub.
  - El enlace **Enviar por correo** genera un `mailto:` con asunto y mensaje; al servir
    la página por `http(s)` incluye también la URL actual.
  - El vídeo de fondo se reproduce en bucle, silenciado y a 1920 × 1080; si no carga,
    se ve el póster.
  - El botón **Música** reproduce y pausa el archivo; el estado `aria-pressed` cambia
    correctamente.
  - Sin errores en consola ni scroll horizontal.
  - En 360 × 640, 390 × 844, 1366 × 768 y 1440 × 900 todo cabe sin desplazamiento
    vertical.
  - `prefers-reduced-motion` desactiva las animaciones.

---

## 9. Antes de entregar

- [x] Nombres actualizados a **SihaoLi** en `index.html` y en este README.
- [ ] Revisar la ortografía del mensaje.
- [ ] Probar en un móvil real.
- [ ] Publicar y añadir el enlace en la entrega.
- [ ] Entregar la carpeta completa (código, recursos y README).
