//function numeroRandom(){
//    let numero = Math.floor(Math.random() * 10)
//    return numero
//}
//console.log(Math.floor(Math.random() * 10))
//numeroRandom()
//export default numeroRandom

const fondos = [
    "imagen-1.jpg",
    "imagen-2.jpg",
    "imagen-3.jpg",
    "imagen-4.jpg",
    "imagen-5.jpg",
    "imagen-6.jpg",
    "imagen-7.jpg",
    "imagen-8.jpg",
    "imagen-9.jpg",
    "imagen-10.jpg",
  ];

let fondoActual

export default function cambiarFondo() {
    const disponibles = fondos.filter(fondo => fondo !== fondoActual) 
    const indice = Math.floor(Math.random() * disponibles.length);
    fondoActual = disponibles[indice];

    document.body.style.backgroundImage = `
    linear-gradient(var(--overlay-dark), var(--overlay-dark)),
    url("./images/${fondoActual}")`;
}