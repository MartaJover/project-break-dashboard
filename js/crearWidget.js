
function creatWidgetReloj() {
    return `
        <div class="clock-card">
            <p>Son las...</p>
            <div id="digital-clock"></div>
            <div id="fecha-hoy"></div>
            <div id="mensaje-reloj"></div>
        </div>
    `
}

function crearWidgetContrasena() {
    return `
        <h2>Crea tu contraseña segura 🔒</h2>
        <div id="key-generator" class="key-card">
            <div>
                <label for="key-generator-input">Tamaño contraseña (12-50)</label>
                <input type="number" id="key-generator-input" name="numero-caracteres" min="12" max="50" />
            </div>
            <div>
                <button type="button" id="generar-contrasena" class="btn-submit">Generar contraseña</button>
            </div>
            <div id="mostrar-contrasena">

            </div>
        </div>
    `
}

function crearWidgetLinks() {
    return `
        <h2>Añade tu enlace de interés 🔗</h2>
        <div id="links-card">
            <div class="input-enlace">
                <label for="url-name">Nombre de tu enlace</label>
                <input type="text" name="url-name" id="url-name">
            </div>
            <div class="input-enlace">
                <label for="url">Aquí tu enlace</label>
                <input type="url" name="url" id="url">
            </div>
            <button id="añadir-enlace">Añadir enlace</button>
            <div id="new-link">

            </div>
        </div>
    `
}

function crearWidgetWeather() {
    return `
        <h2 id="weather-location">Estación meteorológica</h2>
        <h3 id="weather-condition">Condiciones</h3>
        <div id="condiciones">
            <img id="weather-icon" alt="Icono del tiempo">
            <p id="weather-temperature"></p>
            <p>Precipitación: <span id="weather-precipitation"></span> mm</p>
            <p>Humedad: <span id="weather-humidity"></span>%</p>
            <p>Viento: <span id="weather-wind"></span> km/h</p>
        </div>
        <h3>Previsión por horas</h3>
        <div id="hourly-forecast"></div>
    `
}

export {creatWidgetReloj, crearWidgetContrasena, crearWidgetLinks, crearWidgetWeather}
