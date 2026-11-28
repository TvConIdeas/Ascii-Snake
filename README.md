# ASCII Snake

Snake clásico en una interfaz de terminal hecha con caracteres ASCII. Es un sitio estático, sin dependencias ni proceso de compilación, creado por [TvConIdeas](https://github.com/TvConIdeas).

## Jugar

- Mover: flechas o `W`, `A`, `S`, `D`.
- Pausar o continuar: `P` o barra espaciadora.
- Reiniciar: `R`; después de perder también puedes usar `Enter`.
- En móvil: usa el pad direccional o desliza sobre el tablero.
- Elige velocidad Lenta, Normal o Rápida y el tamaño Small (10×9), Standard (17×15) o Large (24×21).
- El récord se guarda en el navegador.

Para probarlo localmente, sirve la carpeta con cualquier servidor estático, por ejemplo la extensión Live Server de VS Code. Los módulos JavaScript del navegador no funcionan de forma consistente al abrir `index.html` directamente con `file://`.

## Publicar en GitHub Pages

1. Sube el contenido de esta carpeta a la rama `main` del repositorio.
2. Abre **Settings → Pages** en GitHub.
3. En **Build and deployment**, elige **Deploy from a branch**.
4. Selecciona la rama **main** y la carpeta **/(root)**; guarda los cambios.
5. Cuando termine el despliegue, Pages mostrará el enlace público del juego en esa misma sección.

## Estructura

```text
Ascii-Snake/
├── css/
│   ├── base.css           # Reset, paleta y layout adaptable
│   └── snake-ascii.css    # Tablero, estados y controles táctiles
├── js/
│   ├── config.js          # Tamaño, velocidad, caracteres y almacenamiento
│   ├── state.js           # Estado, movimiento, colisiones y puntaje
│   ├── renderer.js        # Dibujo del tablero ASCII y marcadores
│   ├── input.js           # Teclado, botones y gesto swipe
│   └── main.js            # Loop de juego con tick fijo
├── index.html
└── README.md
```
