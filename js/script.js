//https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API key}
let countryCode = "BR"
var apiCountryURL = `https://flagsapi.com/${countryCode}/flat/64.png`
const cityInput = document.querySelector("#city-input")
const searchBtn = document.querySelector("#search")

const cityElement = document.querySelector("#city")
const tempElement = document.querySelector("#temperature span")
const descElement = document.querySelector("#description")
const weatherIconElement = document.querySelector("#weather-icon")
const countryElement = document.querySelector("#country")
const umidityElement = document.querySelector("#umidity span")
const windElement = document.querySelector("#wind span")

const weatherDataContainer = document.querySelector("#weather-data")

const getWeatherData = async (city) => {
  const apiWeatherURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}&lang=pt_br`

  const response = await fetch(apiWeatherURL)
  const data = await response.json()

  return data
}

const showWeatherData = async (city) => {
  const data = await getWeatherData(city)
  cityElement.innerText = data.name
  tempElement.innerText = `${parseInt(data.main.temp)}`
  descElement.innerText = data.weather[0].description
  weatherIconElement.setAttribute(
    "src",
    `http://openweathermap.org/img/wn/${data.weather[0].icon}.png`,
  )
  countryCode = data.sys.country.toUpperCase()
  countryElement.setAttribute(
    "src",
    `https://flagsapi.com/${countryCode}/flat/64.png`,
  )
  umidityElement.innerText = `${data.main.humidity}%`
  windElement.innerText = `${data.wind.speed}km/h`

  weatherDataContainer.classList.remove("hide")
}

searchBtn.addEventListener("click", (e) => {
  e.preventDefault()
  let city = cityInput.value
  if (city) {
    showWeatherData(city)
  }
})

cityInput.addEventListener("keyup", (e) => {
  if (e.code === "Enter") {
    let city = e.target.value
    if (city) {
      showWeatherData(city)
    }
  }
})
