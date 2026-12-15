function createLink(){
    const botonAñadir = document.querySelector("#añadir-enlace")
    // Buscamos los elementos del formulario y recuperamos los enlaces guardados
    const guardados = localStorage.getItem("enlaces")
    const enlaces = guardados ? JSON.parse(guardados) : []
    let urlName = document.querySelector("#url-name")
    let url = document.querySelector("#url")
    const contenedorLinks = document.querySelector("#new-link")

    // Mostramos en la página todos los enlaces que tenemos guardados
    function renderLinks(){
        contenedorLinks.innerHTML = ""

        enlaces.forEach((enlace) => {
            const linkItem = createLinkItem(enlace)
            contenedorLinks.appendChild(linkItem)
        })
    }

    // Creamos los elementos HTML de un enlace y su botón para eliminarlo
    function createLinkItem(enlace){
        const linkItem = document.createElement("div")
        const linkElement = document.createElement("a")
        const deleteButton = document.createElement("button")

        linkItem.classList.add("link-pill")

        linkElement.href = enlace.url
        linkElement.target = "_blank"
        linkElement.textContent = enlace.nombre

        deleteButton.type = "button"
        deleteButton.classList.add("delete-link")
        deleteButton.textContent = "x"
        // Eliminamos el enlace, guardamos la lista actualizada y volvemos a mostrarla
        deleteButton.addEventListener("click", () => {
            // Buscamos la posición del enlace que se ha pulsado para poder eliminarlo del array
            const index = enlaces.indexOf(enlace)
            // Eliminamos del array (con splice) el enlace que está en esa posición - splice(index, 1) index=posicion, 1=cantidad de elementos a eliminar
            enlaces.splice(index, 1)
            // Guardar la nueva array de enlaces en localStorage
            localStorage.setItem("enlaces", JSON.stringify(enlaces))
            renderLinks()
        })
        linkItem.appendChild(linkElement)
        linkItem.appendChild(deleteButton)

        return linkItem
    }
    renderLinks()

    botonAñadir.addEventListener("click", () => {
        const nuevoEnlace = {
            nombre: urlName.value,
            url: url.value
        }
        enlaces.push(nuevoEnlace)
        localStorage.setItem("enlaces", JSON.stringify(enlaces))
        renderLinks()

    })

}

export default createLink