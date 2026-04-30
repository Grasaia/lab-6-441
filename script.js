document.addEventListener('DOMContentLoaded', () => {
    const selectLocation = document.getElementById('location-select');
    const searchBtn = document.getElementById('search-btn');
    
    // UI Containers
    const placeholderContainer = document.getElementById('placeholder-container');
    const loadingContainer = document.getElementById('loading-container');
    const errorContainer = document.getElementById('error-container');
    const resultsContainer = document.getElementById('results-container');
    const errorMessage = document.getElementById('error-message');

    // UI Updating Elements - Today
    const dateToday = document.getElementById('date-today');
    const todaySunrise = document.getElementById('today-sunrise');
    const todaySunset = document.getElementById('today-sunset');
    const todayDawn = document.getElementById('today-dawn');
    const todayDusk = document.getElementById('today-dusk');
    const todayLength = document.getElementById('today-length');
    const todayNoon = document.getElementById('today-noon');
    const todayTimezone = document.getElementById('today-timezone');

    // UI Updating Elements - Tomorrow
    const dateTomorrow = document.getElementById('date-tomorrow');
    const tomSunrise = document.getElementById('tom-sunrise');
    const tomSunset = document.getElementById('tom-sunset');
    const tomDawn = document.getElementById('tom-dawn');
    const tomDusk = document.getElementById('tom-dusk');
    const tomLength = document.getElementById('tom-length');
    const tomNoon = document.getElementById('tom-noon');
    const tomTimezone = document.getElementById('tom-timezone');

    function hideAllContainers() {
        placeholderContainer.classList.add('hidden');
        loadingContainer.classList.add('hidden');
        errorContainer.classList.add('hidden');
        resultsContainer.classList.add('hidden');
    }

    function showError(message) {
        hideAllContainers();
        errorMessage.textContent = message;
        errorContainer.classList.remove('hidden');
    }

    async function fetchSolarData(lat, lng, date) {
        const url = `https://api.sunrisesunset.io/json?lat=${lat}&lng=${lng}&date=${date}`;
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        if (data.status !== "OK") {
            throw new Error(`API error! status: ${data.status}`);
        }
        return data.results;
    }

    function updateCard(type, data) {
        if (type === 'today') {
            dateToday.textContent = data.date;
            todaySunrise.textContent = data.sunrise;
            todaySunset.textContent = data.sunset;
            todayDawn.textContent = data.dawn;
            todayDusk.textContent = data.dusk;
            todayLength.textContent = data.day_length;
            todayNoon.textContent = data.solar_noon;
            todayTimezone.textContent = data.timezone;
        } else {
            dateTomorrow.textContent = data.date;
            tomSunrise.textContent = data.sunrise;
            tomSunset.textContent = data.sunset;
            tomDawn.textContent = data.dawn;
            tomDusk.textContent = data.dusk;
            tomLength.textContent = data.day_length;
            tomNoon.textContent = data.solar_noon;
            tomTimezone.textContent = data.timezone;
        }
    }

    searchBtn.addEventListener('click', async () => {
        const selectedOption = selectLocation.options[selectLocation.selectedIndex];
        
        if (selectLocation.value === "") {
            showError("Please select a location from the dropdown before searching.");
            return;
        }

        const lat = selectedOption.getAttribute('data-lat');
        const lng = selectedOption.getAttribute('data-lng');

        hideAllContainers();
        loadingContainer.classList.remove('hidden');

        try {
            // Fetch both today and tomorrow in parallel
            const [todayData, tomorrowData] = await Promise.all([
                fetchSolarData(lat, lng, 'today'),
                fetchSolarData(lat, lng, 'tomorrow')
            ]);

            updateCard('today', todayData);
            updateCard('tomorrow', tomorrowData);

            hideAllContainers();
            resultsContainer.classList.remove('hidden');
            
        } catch (error) {
            console.error("Error fetching data:", error);
            showError("Failed to fetch solar data. Please try again later.");
        }
    });
});
