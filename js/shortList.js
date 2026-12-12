let urlName = document.querySelector("#url-name")
let url = document.querySelector("#url")

function createLink(){
    const botonAñadir = document.querySelector("#añadir-enlace")
    const guardados = localStorage.getItem("enlaces")
    const enlaces = guardados ? JSON.parse(guardados) : []

    enlaces.forEach(enlace => {
        const htmlEnlace = `<a href="${enlace.url}" target="_blank">${enlace.nombre}</a>`
        document.querySelector("#new-link").insertAdjacentHTML("beforeend", htmlEnlace);
    })

    botonAñadir.addEventListener("click", () => {
        const nuevoEnlace = {
            nombre: urlName.value,
            url: url.value
        }
        enlaces.push(nuevoEnlace)
        localStorage.setItem("enlaces", JSON.stringify(enlaces))

    })
}

export default createLink