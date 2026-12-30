# Prompt para hacer una página como Pulpa

Cambia lo que está en MAYÚSCULAS, pégalo en Claude Code y pon tus fotos en `src/assets/images/`.

```text
Actúa como diseñador web y desarrollador front-end. Construye una página de una sola pantalla larga para mi marca MARCA, que vende PRODUCTO (por ejemplo: hamburguesas, relojes, velas, café).

IMÁGENES
Tengo NÚMERO fotos del producto en la carpeta src/assets/images/, vistas desde arriba, centradas, con fondo transparente (PNG o WebP). Úsalas tal cual, sin recortarlas ni deformarlas. Si te falta alguna y tienes un generador de imágenes conectado, dime primero cuánto cuesta y espera mi aprobación.

TECNOLOGÍA
Astro con TypeScript estricto y GSAP con ScrollTrigger, instalados con npm. Sin React ni otros frameworks de interfaz.
- Un componente .astro por sección, con su HTML y sus estilos. La página solo los une.
- Los productos y los textos en src/data, con tipos, para que yo pueda cambiarlos sin tocar lo demás.
- Las animaciones en src/scripts, un módulo por comportamiento. Separa los cálculos puros de lo que toca la pantalla.
- Nombres de código en inglés, sin innerHTML, sin any y sin números mágicos.
- ESLint, Stylelint, Prettier, pruebas unitarias con Vitest y de navegador con Playwright en computadora y celular, y revisión de accesibilidad con axe.

SECCIÓN 1, PORTADA
- El producto gigante, centrado abajo, cortado a la mitad por el borde de la pantalla. Gira despacio y puedo arrastrarlo con el dedo o el ratón.
- Detrás del producto, una sola palabra enorme en tipografía condensada.
- Cada producto tiene su propio mundo: color de fondo, color de letras e ingredientes flotando, algunos borrosos para dar profundidad.
- Al cambiar de producto, todo pasa a la vez en 1.5 segundos: las letras salen hacia arriba una por una, el fondo nuevo crece desde el producto con un borde de olas irregulares y un filo de luz del color del producto, saltan gotas, el producto da una vuelta completa y se convierte en el siguiente, y los ingredientes nuevos aparecen con rebote.
- Flechas, miniaturas y cambio automático con botón de pausa. Muestra también el número: 01 de 5.
- Al salir de la portada, la cámara entra en el producto hasta llenar la pantalla, y una ola del color del papel abre la sección siguiente.

SECCIÓN 2, CARTA
La pantalla se queda fija y el scroll mueve los productos de lado. Detrás de cada uno crece un círculo de su color. En celular, que se deslice con el dedo.

SECCIÓN 3, EL CORTE
Fondo oscuro y el producto entero. La pantalla se queda fija y el scroll saca un pedazo en forma de cuña. Entre los dos bordes se estiran hilos de JUGO, QUESO o CARAMELO: se afinan, se rompen uno por uno y gotean. Usa dos copias de la misma foto con clip-path; no necesitas otra imagen.

SECCIÓN 4, PROCESO
Tengo un video corto de JUGO LLENANDO UN VASO, convertido en fotos numeradas en public/images/pour/ (000.webp, 001.webp...). La pantalla se queda fija y el scroll pasa las fotos en un canvas, como si fuera la barra del video. Al lado, tres pasos que se encienden a su tiempo: PASO 1, PASO 2, PASO 3. Carga las fotos después de la portada para no hacerla lenta. No dibujes líquidos con código: se ven falsos.

SECCIÓN 5, ARMA EL TUYO
Botones para elegir base, mezcla, extras y tamaño. La foto del vaso cambia de color según la mezcla, y el total cambia al instante. Un botón prepara el texto del pedido; no lo envíes a ningún lado.

SECCIÓN 6, ANTOJOS
Una lista de palabras enormes (dulce, ácido, suave). Al pasar por encima o tocar una, cambian el color de toda la sección y el producto.

SECCIÓN 7, CIERRE
Una frase corta gigante sobre una foto oscurecida del local, los productos entrando desde los bordes y un botón de ACCIÓN (pedir por WhatsApp, reservar, comprar).

REGLAS
- El menú de arriba se convierte en una pastilla fija al bajar.
- Que se vea bien en celular (390 px) y en computadora (1366 px), sin texto tapado por imágenes.
- Si la persona tiene activado "reducir movimiento", muestra todo sin animaciones.
- No inventes testimonios, premios ni cifras.
- Cuando termines, abre la página, toma capturas de cada sección en los dos tamaños y corrige lo que se vea mal antes de entregármela.
```
