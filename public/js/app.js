const form = document.getElementById('weatherForm')
const countryInput = document.getElementById('countryInput')
const submitBtn = document.getElementById('submitBtn')
const btnText = document.getElementById('btnText')
const spinner = document.getElementById('spinner')
const errorMessage = document.getElementById('errorMessage')
const results = document.getElementById('results')

const countryEl = document.getElementById('country')
const latitudeEl = document.getElementById('latitude')
const longitudeEl = document.getElementById('longitude')
const temperatureEl = document.getElementById('temperature')

// loading state: disable the button and show the spinner
const setLoading = (isLoading) => {
    submitBtn.disabled = isLoading
    spinner.hidden = !isLoading
    btnText.hidden = isLoading
}

const showError = (message) => {
    errorMessage.textContent = message
    errorMessage.hidden = false
    results.hidden = true
}

const showResults = (data) => {
    countryEl.textContent = data.country
    latitudeEl.textContent = data.latitude
    longitudeEl.textContent = data.longitude
    temperatureEl.textContent = data.temperature
    errorMessage.hidden = true
    results.hidden = false
}

const getWeather = async (country) => {
    setLoading(true)
    try {
        const response = await fetch('/weather?address=' + encodeURIComponent(country))
        const data = await response.json()

        if (data.error) {
            showError(data.error)
        } else {
            showResults(data)
        }
    } catch (e) {
        showError('Could not reach the server, please try again')
    } finally {
        setLoading(false)
    }
}

form.addEventListener('submit', (e) => {
    e.preventDefault()
    const country = countryInput.value.trim()
    if (country) {
        getWeather(country)
    }
})