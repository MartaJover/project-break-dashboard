// Array de imágenes con todos los fondos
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

// Definimos la variable donde guardaremos la imagen de fondo
let fondoActual

export default function cambiarFondo() {
    // Los fondos disponibles serán aquellos distintos al que se está usando
    const disponibles = fondos.filter(fondo => fondo !== fondoActual) 
    // Número aleatorio entre el 1 y el 10 porque hay 10 imágenes
    const indice = Math.floor(Math.random() * disponibles.length);

    fondoActual = disponibles[indice];
    // Overlay para que se vea mejor el contenido encima
    document.body.style.backgroundImage = `
    linear-gradient(var(--overlay-dark), var(--overlay-dark)),
    url("./images/${fondoActual}")`;
}