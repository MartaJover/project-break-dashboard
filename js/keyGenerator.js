const mayusculas = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];
const minusculas = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"];
const numeros = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
const simbolos = ["!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "-", "_", "=", "+"];

// Unimos todos los caracteres en una sola array
const caracteres = mayusculas.concat(minusculas, numeros, simbolos)

console.log(caracteres)

// Definimos las variables del widget de generación de contraseñas
function widgetSetup() {
  // Input de número
  let tamanoContrasena = document.querySelector("#key-generator-input")
  // Botón de generar contraseña
  const botonGenerar = document.querySelector("#generar-contrasena")
  // Al clicar el botón, se ejecuta la función mostrarContrasena()
  botonGenerar.addEventListener("click", () =>{
    const longitud = Number(tamanoContrasena.value)
    mostrarContrasena(longitud)
  })
}

function nuevaContrasena(longitud) {
  // String vacío que se rellenará
  let contrasena = ""
  // Por cada indice de longitud, rellenar con un caracter aleatorio y añadirlo a contrasena
  for (let i=0; i<longitud; i++) {
    const indice = Math.floor(Math.random() * caracteres.length)
    contrasena += caracteres[indice]
  }

  return contrasena
}

function mostrarContrasena(longitud){
  const contenedorContrasena = document.querySelector("#mostrar-contrasena")
  if(!contenedorContrasena) return
  contenedorContrasena.innerHTML = `
    <h3>Nueva contaseña:</h3>
    <p>${nuevaContrasena(longitud)}</p>
  `

}

export {widgetSetup, nuevaContrasena, mostrarContrasena}