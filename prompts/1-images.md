# Imágenes de la página Pulpa

Úsalos en Gemini, en el mismo chat y en orden. La primera foto manda: las demás copian su luz y su ángulo.

## Foto maestra

```text
Crea una imagen: fotografía de estudio hiperrealista de una rodaja de naranja vista exactamente desde arriba. Círculo completo, centrado, sin recortar, ocupando el 85% de la imagen. Pulpa jugosa con gotas pequeñas, luz suave desde arriba a la izquierda, mucho detalle. Fondo blanco puro y liso, sin sombra. Sin plato, sin manos, sin texto. Imagen cuadrada 1:1.
```

## Cada variante

```text
Repite exactamente la misma foto (mismo ángulo, mismo tamaño, misma luz, fondo blanco puro sin sombra) pero con una rodaja de sandía redonda, con su cáscara verde.
```

Repite cambiando solo el final: rodaja de limón verde, rodaja de kiwi, pitahaya rosada cortada por la mitad.

## Lo que flota alrededor

```text
Con la misma luz: cuatro ramitas de menta sueltas, muy separadas entre sí, sin tocarse, vistas desde arriba. Fondo blanco puro y liso, sin sombra. Imagen cuadrada 1:1.
```

## La foto del cierre

```text
Genera una imagen nueva, horizontal 16:9: fotografía de una barra de jugos tropical de día, vacía. Barra de terrazo claro, pared de azulejos verdes brillantes, repisas de madera llenas de naranjas, sandías, limones, pitahayas y kiwis, plantas de menta, vasos de vidrio limpios, luz de sol entrando por la derecha con sombras de hojas. Colores vivos, mucho detalle. Sin personas, sin texto, sin logotipos.
```

Esta no lleva recorte. Guárdala como `src/assets/images/juice-bar.webp`.

## El video del jugo

Un líquido cayendo se ve falso si se dibuja con código. Aquí sí conviene un video. Este se hizo con Seedance 2.0 Mini en CapCut: 5 segundos, vertical 3:4, 720p. Gastó 60 créditos el 23 de diciembre de 2026.

```text
Static locked camera, straight-on side view, one continuous shot. A tall, empty, clear glass stands centered on a pure white seamless background, whole glass visible with space above. A thick stream of fresh orange juice pours in from above the frame, right in the center. The juice splashes at the bottom, swirls with pulp and small bubbles, and rises steadily until the glass is almost full. The stream thins, breaks into a few drops and stops. The surface settles. Photorealistic studio product shot, soft light, real liquid physics, vivid orange. Background stays pure white the whole time. No hands, no bottle, no text, no logo, no camera movement.
```

El fondo salió gris y no blanco. La página lo aprovecha: estira el borde izquierdo del video para llenar el resto de la pantalla.

Después, conviértelo en fotos con [ffmpeg](https://ffmpeg.org) para que el scroll pueda pasarlas una por una:

```bash
ffmpeg -i jugo.mp4 -t 4.17 -vf scale=720:-2 -c:v libwebp -quality 72 -start_number 0 public/images/pour/%03d.webp
```

Si te sale otra cantidad de fotos, cambia el total en `src/lib/pour-frames.ts`. Cambia también `pour-left-edge.webp`, que es una tira del borde izquierdo del video.

`glass.webp` y `glass-juice-mask.webp` salen del último cuadro del mismo video: la primera guarda las luces y sombras del vaso, y la segunda marca dónde hay jugo para pintarlo del color de la mezcla.

El plan gratis de CapCut deja su marca en la esquina del video.
