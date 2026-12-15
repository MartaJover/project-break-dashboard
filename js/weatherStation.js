const apiKey = "70bfbcaba173404a82d110727261412"
const city = "Jávea"
const weatherApi = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${encodeURIComponent(city)}&days=3&lang=es`

async function cargarWeather() {
    const response = await fetch(weatherApi)

    console.log("1. Response:", response)

    const data = await response.json()
    
    console.log("2. Parsed data:", data)
    console.log("3. Location", data.location)
    console.log("4. Current conditions", data.current)

    document.querySelector("#weather-location").textContent = `${data.location.name}, España`
    document.querySelector("#weather-condition").textContent = `${data.current.condition.text}`
    document.querySelector("#weather-icon").src = `https:${data.current.condition.icon}`
    document.querySelector("#weather-temperature").textContent = `${data.current.temp_c} ºC`
    document.querySelector("#weather-precipitation").textContent = data.current.precip_mm
    document.querySelector("#weather-humidity").textContent = data.current.humidity
    document.querySelector("#weather-wind").textContent = data.current.wind_kph

    const horas = data.forecast.forecastday[0].hour
    const contenedorHoras = document.querySelector("#hourly-forecast")

    horas.forEach(hora => {
        const horaLocal = hora.time.split(" ")[1]

        const elemento = `
            <div class="hour-item">
                <span>${horaLocal}</span>
                <img src="https:${hora.condition.icon}" alt="${hora.condition.text}">
                <span>${hora.temp_c} ºC</span>
            </div>
        `
        contenedorHoras.insertAdjacentHTML("beforeend", elemento)
    })
}

export default cargarWeather