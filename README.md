# Un mar de Navidad

Un pequeño sitio estático, original y adaptable a móviles, creado con HTML, CSS y JavaScript.

## Archivos

- `index.html`: puerta de entrada, carta, capítulos y controles accesibles.
- `style.css`: tema navideño inspirado en un paisaje marino de invierno, diseño responsivo, animaciones y modo de movimiento reducido.
- `app.js`: cuenta regresiva, doce regalos, constelación de mensajes, piano y melodía original mediante Web Audio, y cuatro cupones opcionales.

## Ejecutar

Abrir `index.html` en un navegador moderno, o utilizar un servidor local:

```sh
python3 -m http.server 8000
```

La web se desbloquea visualmente a las **00:00 del 25/12/2026**, hora de Guadalajara (UTC−06:00). Antes solo aparece la cuenta regresiva. El reloj del navegador no es una barrera de seguridad: no publicar el contenido antes de esa fecha si se requiere impedir que terceros lo vean mediante las herramientas del navegador o el código fuente.

La página no envía formularios, no recopila datos y no utiliza analítica. Los regalos que se abren y las ideas que se guardan en los cupones se conservan únicamente en el almacenamiento local del navegador; las notas del minipiano se conservan durante la visita. El audio se inicia solo al tocar un control. La melodía es original.

El sitio está publicado mediante GitHub Pages. La cuenta regresiva controla la apertura visual, no el acceso al código fuente del repositorio público.
