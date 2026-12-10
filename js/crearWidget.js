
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

export {creatWidgetReloj, crearWidgetContrasena}
