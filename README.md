<div align="center">

# 🍊 Pulpa

**Una página de jugos que se mueve con el scroll. La fruta gira, el fondo se llena de jugo y el vaso se sirve mientras bajas.**

Astro · TypeScript estricto · GSAP · Probada en computadora y celular

[Empieza aquí](#empieza-en-un-minuto) · [Hazla tuya](#hazla-tuya) · [Prompts](#prompts) · [Cómo funciona](#cómo-funciona) · [Código](#cómo-está-hecho-el-código) · [Publícala](#publícala)

<img src="screenshots/demo.webp" alt="Recorrido por la página Pulpa" width="100%">

</div>

Es una página de ejemplo para una barra de jugos. Sirve también para helados, café, cocteles o cualquier producto redondo. Aquí está todo: el código, las fotos y los prompts para hacer la tuya.

## Lo que trae

<table>
<tr>
<td width="50%"><img src="screenshots/1.jpg" alt="Portada"><br><b>Portada</b><br>La fruta gira y una ola de jugo cambia todo el color.</td>
<td width="50%"><img src="screenshots/2.jpg" alt="Carta"><br><b>Carta</b><br>El scroll mueve las frutas de lado, cada una en su círculo.</td>
</tr>
<tr>
<td width="50%"><img src="screenshots/3.jpg" alt="El corte"><br><b>El corte</b><br>Un gajo sale y el jugo se estira, gotea y se suelta.</td>
<td width="50%"><img src="screenshots/4.jpg" alt="Del chorro al vaso"><br><b>Del chorro al vaso</b><br>El scroll sirve el jugo, como si movieras la barra de un video.</td>
</tr>
<tr>
<td width="50%"><img src="screenshots/5.jpg" alt="Arma tu vaso"><br><b>Arma tu vaso</b><br>Fruta, mezcla, extras y tamaño. El vaso cambia de color y el total también.</td>
<td width="50%"><img src="screenshots/6.jpg" alt="Antojos"><br><b>Antojos</b><br>Una lista gigante que cambia la fruta y el color.</td>
</tr>
</table>

**En el celular** cada sección se reacomoda:

<img src="screenshots/mobile.jpg" alt="La página Pulpa en el celular" width="100%">

## Empieza en un minuto

Necesitas [Node.js](https://nodejs.org) 22.23.4 o más nuevo. Con nvm, `nvm use` elige la versión correcta.

```bash
git clone https://github.com/jhonreynoso/animated-juice-bar-website.git
cd animated-juice-bar-website
npm install
npm run dev
```

Abre `http://localhost:4321`. Cada cambio que guardes se ve al instante.

## Hazla tuya

### El camino corto: que lo haga la IA

Abre tu asistente de código dentro de la carpeta, pega [este prompt](prompts/3-your-brand.md) y dale tu marca, tus productos y tus fotos.

### El camino manual

**1. Haz tus fotos.** Usa [los prompts de imágenes](prompts/1-images.md) en Gemini o ChatGPT. Todas las frutas deben verse **exactamente desde arriba y del mismo tamaño**. Por eso se piden en el mismo chat, copiando la primera foto.

**2. Quítales el fondo.** Pon tus fotos con fondo blanco en una carpeta `mis-fotos` y ejecuta:

```bash
pip install pillow numpy scipy
python3 tools/remove_background.py mis-fotos src/assets/images
```

El programa recorta un solo producto por foto, así que pide los ingredientes sueltos de uno en uno. Por cada foto salen cuatro archivos: el grande, la miniatura, uno borroso para dar profundidad y otro ampliado para el fondo.

Para cambiar el video del vaso, sigue el final de [los prompts de imágenes](prompts/1-images.md): ahí están el prompt y el comando que lo convierte en fotos.

**3. Cambia los datos.** Todo lo que se lee está en `src/data`. Los productos están en [`flavors.ts`](src/data/flavors.ts):

| Campo                                       | Qué es                                                                                 |
| ------------------------------------------- | -------------------------------------------------------------------------------------- |
| `image`                                     | Nombre de las fotos en `src/assets/images`                                             |
| `word`                                      | La palabra gigante detrás de la fruta. Máximo 8 letras                                 |
| `name`, `shortName`, `description`, `price` | Lo que se lee en la portada, la carta y el armador                                     |
| `colors`                                    | Fondo (`glow` y `shade`), textos (`ink`), palabra gigante (`word`) y líquido (`juice`) |

Los precios de extras y tamaños están en [`cup-options.ts`](src/data/cup-options.ts). El resto de los textos, en [`sections.ts`](src/data/sections.ts), [`cravings.ts`](src/data/cravings.ts) y [`site.ts`](src/data/site.ts).

**4. Revísala en tu celular** antes de enseñarla.

## Prompts

| Prompt                                        | Para qué                                                 |
| --------------------------------------------- | -------------------------------------------------------- |
| [Imágenes](prompts/1-images.md)               | Hacer todas las fotos con la misma luz y el mismo ángulo |
| [Página desde cero](prompts/2-page.md)        | Pedir una página parecida, sección por sección           |
| [Adaptar a tu marca](prompts/3-your-brand.md) | Cambiar este código sin tocarlo tú                       |

## Cómo funciona

<details>
<summary><b>La ola de jugo</b></summary>

Es un círculo con olas que crece desde la fruta y recorta el fondo nuevo con `clip-path`.

</details>

<details>
<summary><b>El vaso que se llena</b></summary>

Es un video hecho con IA, guardado como 101 fotos. El scroll elige cuál se ve en un `canvas`, así que puedes subir y bajar y el jugo te sigue.

</details>

<details>
<summary><b>El vaso que cambia de color</b></summary>

Una foto guarda las luces y las sombras del vaso. Otra marca dónde hay jugo, y esa parte se pinta con el color de la mezcla.

</details>

<details>
<summary><b>El gajo</b></summary>

No hay una foto extra: es la misma fruta dos veces, una sin el gajo y otra solo con él.

</details>

<details>
<summary><b>Las letras</b></summary>

Cada letra es una etiqueta aparte, para que entren y salgan una por una.

</details>

Si alguien tiene activado "reducir movimiento" en su equipo, la página muestra todo el contenido sin las animaciones.

## Cómo está hecho el código

Cada sección es un componente de [Astro](https://astro.build) con su HTML y sus estilos. El navegador recibe el HTML ya hecho y solo descarga el JavaScript de las animaciones.

```text
src/
  pages/        La página: solo une las secciones
  layouts/      Metadatos, tipografías y precarga
  components/   Una carpeta por sección
  data/         Productos, precios y textos, con tipos
  scripts/      Una carpeta por comportamiento
  assets/       Las fotos
  styles/       Variables y estilos generales
tests/          Pruebas en el navegador
tools/          Quitar el fondo de las fotos
prompts/        Los prompts, listos para copiar
```

| Comando            | Qué hace                                               |
| ------------------ | ------------------------------------------------------ |
| `npm run dev`      | Abre la página mientras trabajas                       |
| `npm run build`    | Revisa los tipos y crea la versión final en `dist/`    |
| `npm run check`    | Formato, ESLint, Stylelint, tipos y pruebas unitarias  |
| `npm run test:e2e` | Pruebas en el navegador, con revisión de accesibilidad |

La primera vez, instala el navegador de las pruebas con `npx playwright install chromium`. GitHub repite todas las revisiones en cada cambio.

## Publícala

**Con GitHub Pages:**

1. Entra a **Settings**, luego a **Pages**, y en **Source** elige **GitHub Actions**.
2. Entra a **Actions**, abre **Deploy to GitHub Pages** y presiona **Run workflow**.

Con una cuenta gratis, el repositorio debe ser público.

**Con Netlify:** corre `npm run build` y arrastra la carpeta `dist` a [Netlify Drop](https://app.netlify.com/drop).

## Si algo no sale bien

| Problema                            | Solución                                                                                                       |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| La página avisa que falta una foto  | Revisa que el archivo esté en `src/assets/images` y se llame igual que en los datos, con las mismas minúsculas |
| Queda sombra alrededor del producto | Agrega `--min-color 48` al comando que quita el fondo                                                          |
| El recorte se come un borde claro   | Agrega `--min-color 16`                                                                                        |
| La palabra gigante no cabe          | Usa una más corta                                                                                              |

## Antes de usarla con un cliente

- El armador suma, pero no cobra ni envía nada. Conéctalo a WhatsApp o a tu sistema de pedidos.
- El video del jugo trae la marca de CapCut en una esquina. Para un cliente, usa uno propio o expórtalo sin marca con el plan que lo permite.
- La marca, los textos y los precios son inventados. Cámbialos todos.
- Usa fotos reales del negocio cuando las tengas. Una foto de IA no debe prometer un plato distinto al que se sirve.

## Más páginas como esta

- 🍕 [Brasa, una pizzería](https://github.com/jhonreynoso/animated-pizza-website)
- 🍝 [Sugo, un restaurante de pasta](https://github.com/jhonreynoso/animated-pasta-restaurant-website)

## Créditos

Hecha por [@jhonreynoso.ai](https://www.instagram.com/jhonreynoso.ai/). Las fotos se generaron con Gemini y el video del jugo con Seedance, en CapCut. Está construida con [Astro](https://astro.build) y las animaciones usan [GSAP](https://gsap.com), que tiene [su propia licencia](https://gsap.com/standard-license).
