# Real-Time Weather Dashboard

A modern, responsive real-time Weather Dashboard built purely with HTML5, CSS3, and Vanilla JavaScript. This project fetches real-time data from the OpenWeatherMap API and displays comprehensive weather details using a beautiful glassmorphism UI.

## Features

- **Real-Time Data:** Fetches live weather conditions via the OpenWeatherMap REST API.
- **Robust Error Handling:** Elegantly handles invalid city names, empty inputs, network failures, and API errors (e.g., 401, 404).
- **Comprehensive Details:** Displays City, Country, Temperature, Feels Like, Weather Description, Icon, Humidity, Wind Speed, Pressure, Visibility, Sunrise, Sunset, and Current Date/Time.
- **Modern UI:** Features a sleek glassmorphism aesthetic with animated gradient backgrounds, soft shadows, rounded corners, and hover effects.
- **Fully Responsive:** Mobile-first design that looks great on all screen sizes.
- **UX Best Practices:** Supports "Press Enter" searching, displays a loading spinner during API calls, and automatically clears previous error states.

## Technologies Used

- **HTML5:** Semantic structuring.
- **CSS3:** Flexbox, Grid, CSS Variables, Glassmorphism techniques (`backdrop-filter`), keyframe animations.
- **Vanilla JavaScript (ES6+):** `async/await`, Fetch API, DOM manipulation, template literals, modular functions.
- **NO FRAMEWORKS:** Strict adherence to zero external libraries (No React, Vue, Tailwind, or jQuery).

## API Setup Instructions

1. Go to [OpenWeatherMap](https://openweathermap.org/) and create a free account.
2. Navigate to your account dashboard and generate a new API key.
3. Open `script.js` in your code editor.
4. Locate the configuration section at the top of the file:
   ```javascript
   const API_KEY = "fc691fae20d07fad63d193aeff7ae6e1";