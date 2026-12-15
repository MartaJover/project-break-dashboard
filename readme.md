# PROJECT BRAKE 1 - Dashboard
Este proyecto está pensado para mostrar mis habilidades obtenidas en desarrollo frontend con HTML, CSS Y JavaScript.
Consta de un reloj a tiempo real, un generador de contraseñas, una lista de enlaces guardados y una estación meteorológica.
También tiene un fondo de pantalla aleatorio.

## Funcionalidades
- Reloj con fecha y un mensaje según la hora del día
- Condiciones meteorológicas actuales y la previsión por horas en un carousel
- Generador de contraseñas eligiendo la longitud entre 12 y 50 caracteres
- Guardar enlaces para poder verlos más tarde
- Fondo de pantalla aleatorio
- Dashboard principal o páginas individuales para cada funcionalidad


## Cómo ejecutarlo
Puedes abrir el dashboard aquí: [Dashboard personal](https://martajover.github.io/project-break-dashboard/index.html)

## Estructura del proyecto
- `index.html`: página principal
- `digital-clock.html`, `key-generator.html`, `short-list.html` y `weather-html`: páginas individuales de cada funcionalidad
- `js/`: lógica javascript de los widgets
- `templates/`: plantillas de los elementos HTML básicos, como la navegación del header y footer
- `styles.css`: archivo css de los estilos del proyecto
- `reset.css`: estilos base
- `images/`: carpeta de imágenes usadas como fondos

## Configuración de WeatherAPI
Utilizamos la API de [WeatherApi](https://martajover.github.io/project-break-dashboard/index.html) para obtener las condiciones meteorológicas actuales y la previsión por horas.

Creamos una cuenta en WeatherAPI y añadimos la API key en js/weatherStation.js

## Tecnologías utilizadas
- HTML
- CSS
- JavaScript
- WeatherAPI para consultar los datos meteorológicos
- localStorage para guardar los enlaces en el navegador

## Mejoras futuras
- Ocultar la API key para que no sea pública en GitHub
- Hacer que la contraseña sea copiable con un icono de copiar
- Poder elegir en el widget la ciudad y qué condiciones mostrar
- Cambiar la zona horaria del reloj
- Poder añadir o eliminar fondos de pantalla desde el propio dashboard