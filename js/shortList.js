function createLink(){
    const botonAñadir = document.querySelector("#añadir-enlace")
    const guardados = localStorage.getItem("enlaces")
    const enlaces = guardados ? JSON.parse(guardados) : []
    let urlName = document.querySelector("#url-name")
    let url = document.querySelector("#url")
    const contenedorLinks = document.querySelector("#new-link")

    function renderLinks(){
        contenedorLinks.innerHTML = ""

        enlaces.forEach((enlace) => {
            const linkItem = createLinkItem(enlace)
            contenedorLinks.appendChild(linkItem)
        })
    }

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
        deleteButton.addEventListener("click", () => {
            const index = enlaces.indexOf(enlace)
            enlaces.splice(index, 1)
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