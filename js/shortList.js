let urlName = document.querySelector("#url-name")
let url = document.querySelector("#url")

function createLink(){
    const botonAñadir = document.querySelector("#añadir-enlace")
    botonAñadir.addEventListener("click", () => {
        const guardados = localStorage.value(JSON.parse("enlaces"))
        const enlaces = guardados ? JSON.parse(guardados) : []
        let nuevoEnlace = `<a href="${url.value}">${urlName.value}</a>`
        document.querySelector("#new-link").insertAdjacentHTML("beforeend", nuevoEnlace);
        localStorage.setItem(JSON.stringify(urlName.value, url.value))
    })
}

export default createLink