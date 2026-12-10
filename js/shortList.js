let urlName = document.querySelector("#url-name")
let URL = document.querySelector("#url")

function createLink(){
    const botonAñadir = document.querySelector("#añadir-enlace")
    botonAñadir.addEventListener("click", () => {
        let nuevoEnlace = `<a href="${URL.value}">${urlName.value}</a>`
        document.querySelector("#new-link").insertAdjacentHTML("beforeend", nuevoEnlace);
    })
}

export default createLink