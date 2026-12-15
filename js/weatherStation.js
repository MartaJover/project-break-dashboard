// Guardamos la clave y la ciudad, y construimos la URL para pedir el tiempo y la previsión
const apiKey = "70bfbcaba173404a82d110727261412"
const city = "Jávea"
const weatherApi = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${encodeURIComponent(city)}&days=3&lang=es`

async function cargarWeather() {
    // Pedimos los datos a WeatherAPI y los mostramos en el widget
    const response = await fetch(weatherApi)

    // Respuesta de conjunto de datos
    console.log("1. Response:", response)

    // await espera a que llegue la respuesta del fetch
    // datos en formato objeto que javscript puede leer
    const data = await response.json()

    console.log("2. Parsed data:", data)
    console.log("3. Location", data.location)
    console.log("4. Current conditions", data.current)

    // Rellenamos el widget con la ubicación y las condiciones actuales
    document.querySelector("#weather-location").textContent = `${data.location.name}, España`
    document.querySelector("#weather-condition").textContent = `${data.current.condition.text}`
    document.querySelector("#weather-icon").src = `https:${data.current.condition.icon}`
    document.querySelector("#weather-temperature").textContent = `${data.current.temp_c} ºC`
    document.querySelector("#weather-precipitation").textContent = data.current.precip_mm
    document.querySelector("#weather-humidity").textContent = data.current.humidity
    document.querySelector("#weather-wind").textContent = data.current.wind_kph

    // de data entramos en forecast, elegimos el primer día ([0]) y guardamos su array de horas en horas
    const horas = data.forecast.forecastday[0].hour
    const contenedorHoras = document.querySelector("#hourly-forecast")

    // por cada hora, creamos y mostramos cada elemento de la previsión
    horas.forEach(hora => {
        const horaLocal = hora.time.split(" ")[1]

        const elemento = `
            <div class="hour-item">
                <span>${horaLocal}</span>
                <img src="https:${hora.condition.icon}" alt="${hora.condition.text}">
                <span>${hora.temp_c} ºC</span>
            </div>
        `
        // se añade cada elemento al final en el contenedor
        contenedorHoras.insertAdjacentHTML("beforeend", elemento)
    })
}

export default cargarWeather