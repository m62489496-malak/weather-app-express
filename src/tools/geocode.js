const request = require('request')

const geocode = (address, callback) => {
    const geocodeUrl = 'https://api.mapbox.com/geocoding/v5/mapbox.places/' + encodeURIComponent(address) + '.json?types=country&limit=1&access_token=pk.eyJ1IjoibTYyNDg5NDk2IiwiYSI6ImNtd3o3bTZubzBqZTQzMHM5amN4cTh0NnYifQ.9P79BxDp_E2TNHebo3Bg9g'

    request({ url: geocodeUrl, json: true }, (error, response) => {
        if (error) {
            callback('Unable to connect to geocode service', undefined)
        } else if (response.body.message) {
            callback(response.body.message, undefined)
        } else if (response.body.features.length == 0) {
            callback('Country not found, try another name', undefined)
        } else {
            callback(undefined, {
                latitude: response.body.features[0].center[1],
                longitude: response.body.features[0].center[0]
            })
        }
    })
}

module.exports = geocode