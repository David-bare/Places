const axios = require('axios');

const HttpError = require('../models/http-error');

const API_KEY = process.env.GOOGLE_API_KEY || 'AIzaSyBSpVGGTJJ7WAF6wML1lm2vcjZ7WfOSazg'; // Replace

// async function getCoordsForAddress(address) {
//     // return {
//     //     lat: 40.7484474,
//     //     lng: -73.9871516
//     // };
//     const response = await axios.get(`https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${API_KEY}`);
    
//     const data = response.data;
//     console.log('Google Geocoding response:', data);
//     console.log('Geocoding error:', data.error_message);
    
//     if (!data || data.status === 'ZERO_RESULTS') {
//         const error = new HttpError('Could not find location for the specified address.', 422);
//         throw error;
//     }

//     const coordinates = data.results[0].geometry.location;
//     return coordinates;
// }


async function getCoordsForAddress(address) {
    const response = await axios.get(
        `https://geocode.googleapis.com/v4/geocode/address/${encodeURIComponent(address)}`,
        {
            headers: {
                'X-Goog-Api-Key': API_KEY
            }
        }
    );

    const data = response.data;

    console.log('Geocoding response:', data);

    if (!data.results || data.results.length === 0) {
        throw new HttpError(
            'Could not find a location for the specified address.',
            422
        );
    }

    const location = data.results[0].location;

    return {
        lat: location.latitude,
        lng: location.longitude
    };
}


module.exports = getCoordsForAddress;