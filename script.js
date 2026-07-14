// ==========================================================================
// CONFIGURATION
// ==========================================================================
// IMPORTANT: Insert your OpenWeatherMap API Key below before running.
const API_KEY = "fc691fae20d07fad63d193aeff7ae6e1"; 
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// ==========================================================================
// DOM ELEMENTS
// ==========================================================================
const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const weatherCard = document.getElementById("weather-card");
const loadingSpinner = document.getElementById("loading");
const errorContainer = document.getElementById("error-container");
const errorText = document.getElementById("error-text");

// ==========================================================================
// EVENT LISTENERS
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    searchBtn.addEventListener("click", handleSearch);
    cityInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            handleSearch();
        }
    });
});

// ==========================================================================
// CORE FUNCTIONS
// ==========================================================================

/**
 * Handles the search action triggered by button click or Enter key.
 */
function handleSearch() {
    const city = cityInput.value.trim();
    if (!city) {
        showError("Please enter a city name.");
        return;
    }
    fetchWeather(city);
}

/**
 * Fetches real-time weather data from OpenWeatherMap API.
 * @param {string} city - The name of the city to search for.
 */
async function fetchWeather(city) {
    clearWeather();
    showLoading();

    try {
        const response = await fetch(`${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        
        if (!response.ok) {
            // Handle specific HTTP errors
            if (response.status === 404) {
                throw new Error("City not found. Please check the spelling.");
            } else if (response.status === 401) {
                throw new Error("Invalid API Key. Please verify your OpenWeatherMap key.");
            } else {
                throw new Error("An error occurred while fetching the weather data.");
            }
        }

        const data = await response.json();
        displayWeather(data);

    } catch (error) {
        // Handle network failures and API errors
        showError(error.message || "Network failure. Please check your internet connection.");
    } finally {
        hideLoading();
    }
}

/**
 * Parses JSON data and dynamically renders it to the DOM.
 * @param {Object} data - The parsed JSON response from the API.
 */
function displayWeather(data) {
    // 1. Parse nested JSON data
    const { 
        name, 
        main: { temp, feels_like, humidity, pressure }, 
        weather, 
        wind: { speed }, 
        visibility, 
        sys: { country, sunrise, sunset } 
    } = data;
    
    const weatherDesc = weather[0].description;
    const weatherIcon = weather[0].icon;

    // 2. Format localized strings
    const visibilityKm = (visibility / 1000).toFixed(1);
    
    // 3. Update DOM elements
    document.getElementById("city-name").textContent = name;
    document.getElementById("country-name").textContent = country;
    document.getElementById("temperature").textContent = `${Math.round(temp)}°C`;
    document.getElementById("feels-like").textContent = `${Math.round(feels_like)}°C`;
    document.getElementById("weather-description").textContent = weatherDesc;
    document.getElementById("humidity").textContent = `${humidity}%`;
    document.getElementById("wind-speed").textContent = `${speed} m/s`;
    document.getElementById("pressure").textContent = `${pressure} hPa`;
    document.getElementById("visibility").textContent = `${visibilityKm} km`;
    
    // Format and set times
    document.getElementById("sunrise").textContent = formatTime(sunrise);
    document.getElementById("sunset").textContent = formatTime(sunset);
    document.getElementById("current-date").textContent = formatDate();

    // Set weather icon
    const iconUrl = `https://openweathermap.org/img/wn/${weatherIcon}@4x.png`;
    document.getElementById("weather-icon").src = iconUrl;

    // 4. Reveal the weather card
    weatherCard.classList.remove("hidden");
    cityInput.value = ""; // Clear input after successful search
}

// ==========================================================================
// UTILITY FUNCTIONS
// ==========================================================================

function showLoading() {
    loadingSpinner.classList.remove("hidden");
}

function hideLoading() {
    loadingSpinner.classList.add("hidden");
}

function showError(message) {
    errorText.textContent = message;
    errorContainer.classList.remove("hidden");
    weatherCard.classList.add("hidden");
}

function clearWeather() {
    errorContainer.classList.add("hidden");
    weatherCard.classList.add("hidden");
}

/**
 * Converts a Unix timestamp to a localized time string.
 * @param {number} unixTimestamp 
 * @returns {string} Formatted time (e.g., "6:30 AM")
 */
function formatTime(unixTimestamp) {
    const date = new Date(unixTimestamp * 1000);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

/**
 * Generates a localized string for the current date and time.
 * @returns {string} Formatted date (e.g., "Mon, Oct 15, 2026")
 */
function formatDate() {
    const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date().toLocaleDateString(undefined, options);
}