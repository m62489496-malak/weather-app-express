const express = require('express')
const path = require('path')
const geocode = require('./tools/geocode')
const forecast = require('./tools/forecastFile')

const app = express()
const port = process.env.PORT || 3000

// serve the front-end files (HTML, CSS, JS) from the public folder
const publicDirectory = path.join(__dirname, '../public')
app.use(express.static(publicDirectory))

// API route used by the front-end
app.get('/weather', (req, res) => {
    if (!req.query.address) {
        return res.send({ error: 'You must provide a country name' })
    }

    geocode(req.query.address, (error, geoData) => {
        if (error) {
            return res.send({ error })
        }

        forecast(geoData.latitude, geoData.longitude, (error, forecastData) => {
            if (error) {
                return res.send({ error })
            }

            res.send({
                country: req.query.address,
                latitude: geoData.latitude,
                longitude: geoData.longitude,
                temperature: forecastData.temperature
            })
        })
    })
})

// any other route
app.use((req, res) => {
    res.status(404).send('404 Page Not Found')
})

app.listen(port, () => {
    console.log('Server is running on port ' + port)
})