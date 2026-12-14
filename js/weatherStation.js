const apiKey = "70bfbcaba173404a82d110727261412"
const city = "Xàbia"
const weatherApi = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=3&lang=es`

function cargarWeather() {
    fetch(weatherApi)
    .then(response => response.json())
    .then(w => {
        document.querySelector("#weather-location").textContent =
        `${w.location.name}, España`

        document.querySelector("#weather-condition").textContent =
        `${w.current.condition.text}`

        document.querySelector("#weather-icon").src = `https:${w.current.condition.icon}`
        document.querySelector("#weather-temperature").textContent = `${w.current.temp_c} ºC`
        document.querySelector("#weather-precipitation").textContent = w.current.precip_mm
        document.querySelector("#weather-humidity").textContent = w.current.humidity
        document.querySelector("#weather-wind").textContent = w.current.wind_kph

        const horas = w.forecast.forecastday[0].hour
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
    });
}

export default cargarWeather