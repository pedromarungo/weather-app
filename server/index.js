/**
 * Weather API Server
 * This server provides weather information through a REST API endpoint.
 */

// Import required dependencies
const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');
require('dotenv').config();

// Initialize Express app and define port
const app = express();
const port = 5000;

app.use(cors()); // Enable CORS for all routes
app.use(express.json()); // Parse JSON request bodies

/**
 * GET /api/weather endpoint
 * Retrieves weather information for a specified city
 * @param {string} req.query.city - The name of the city to get weather data for
 * @returns {Promise<void>} - Returns weather data in the response
 */
app.get('/api/weather', async(req, res) => {
    const { city } = req.query;
    try {
        const response = await fetch(`http://api.weatherapi.com/v1/forecast.json?key=${process.env.WEATHER_API_KEY}&q=${city}&days=7`);
        if(!response.ok) {
            return res.status(response.status).json({ error: 'Failed to fetch weather data' });
        }

        const data = await response.json();
        res.json(data);
    } catch (error) {
        console.log('Error fetching weather data:', error);
        res.status(500).json({ error: 'Failed to fetch weather data' });
    }
} )

// Start the server and listen on the specified port
app.listen(port, () => {
    console.log('Server running on port:', port);
});