const mayusculas = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];
const minusculas = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"];
const numeros = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
const simbolos = ["!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "-", "_", "=", "+"];

const caracteres = mayusculas.concat(minusculas, numeros, simbolos)

console.log(caracteres)

//tamanoContrasena.addEventListener("input", () => {
//  let longitud = Number(tamanoContrasena.value)

//  console.log(nuevaContrasena(longitud))
//})
function widgetSetup() {
  let tamanoContrasena = document.querySelector("#key-generator-input")
  const botonGenerar = document.querySelector("#generar-contrasena")
  botonGenerar.addEventListener("click", () =>{
  const longitud = Number(tamanoContrasena.value)
  mostrarContrasena(longitud)
})
}

function nuevaContrasena(longitud) {
  let contrasena = ""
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