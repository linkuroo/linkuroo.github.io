// Material 3 Expressive Dynamic Engine
document.addEventListener('DOMContentLoaded', () => {

    // 1. Live Clock (GMT+3)
    const m3Clock = document.getElementById('m3Clock');
    function updateClock() {
        if (!m3Clock) return;
        const now = new Date();
        m3Clock.textContent = now.toLocaleTimeString('ru-RU', {
            timeZone: 'Europe/Moscow',
            hour: '2-digit',
            minute: '2-digit'
        });
    }
    setInterval(updateClock, 1000);
    updateClock();

    // 2. Live Krasnodar weather
    const weatherTemperature = document.getElementById('weatherTemperature');
    const weatherCondition = document.getElementById('weatherCondition');
    const weatherDetails = document.getElementById('weatherDetails');
    const weatherUpdated = document.getElementById('weatherUpdated');
    const weatherIcon = document.getElementById('weatherIcon');
    const weatherUrl = 'https://api.open-meteo.com/v1/forecast?latitude=45.0355&longitude=38.9753&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto';

    const weatherDescriptions = {
        0: ['Ясно', 'clear_day'],
        1: ['Преимущественно ясно', 'partly_cloudy_day'],
        2: ['Переменная облачность', 'partly_cloudy_day'],
        3: ['Пасмурно', 'cloud'],
        45: ['Туман', 'foggy'],
        48: ['Изморозь и туман', 'foggy'],
        51: ['Лёгкая морось', 'rainy'],
        53: ['Морось', 'rainy'],
        55: ['Сильная морось', 'rainy'],
        56: ['Ледяная морось', 'weather_hail'],
        57: ['Сильная ледяная морось', 'weather_hail'],
        61: ['Небольшой дождь', 'rainy'],
        63: ['Дождь', 'rainy'],
        65: ['Сильный дождь', 'rainy'],
        66: ['Ледяной дождь', 'weather_hail'],
        67: ['Сильный ледяной дождь', 'weather_hail'],
        71: ['Небольшой снег', 'weather_snowy'],
        73: ['Снег', 'weather_snowy'],
        75: ['Сильный снег', 'weather_snowy'],
        77: ['Снежные зёрна', 'weather_snowy'],
        80: ['Кратковременный дождь', 'rainy'],
        81: ['Ливень', 'rainy'],
        82: ['Сильный ливень', 'rainy'],
        85: ['Снегопад', 'weather_snowy'],
        86: ['Сильный снегопад', 'weather_snowy'],
        95: ['Гроза', 'thunderstorm'],
        96: ['Гроза с градом', 'thunderstorm'],
        99: ['Сильная гроза с градом', 'thunderstorm']
    };

    async function updateWeather() {
        if (!weatherTemperature || !weatherCondition || !weatherDetails || !weatherUpdated || !weatherIcon) return;

        try {
            const response = await fetch(weatherUrl);
            if (!response.ok) throw new Error(`Weather request failed: ${response.status}`);

            const data = await response.json();
            const current = data.current;
            if (!current || typeof current.temperature_2m !== 'number') {
                throw new Error('Weather response is missing current conditions');
            }

            const [description, icon] = weatherDescriptions[current.weather_code] || ['Погодные условия', 'partly_cloudy_day'];
            weatherTemperature.textContent = `${Math.round(current.temperature_2m)}°`;
            weatherCondition.textContent = description;
            weatherDetails.textContent = `Ощущается как ${Math.round(current.apparent_temperature)}° · ветер ${Math.round(current.wind_speed_10m)} км/ч`;
            weatherIcon.textContent = icon;
            weatherUpdated.textContent = `Обновлено в ${new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}`;
        } catch (error) {
            weatherCondition.textContent = 'Не удалось загрузить погоду';
            weatherDetails.textContent = 'Проверьте подключение и попробуйте позже';
            weatherUpdated.textContent = '';
            console.error('Unable to update weather:', error);
        }
    }

    updateWeather();
    setInterval(updateWeather, 10 * 60 * 1000);

    // 3. Material 3 Dynamic Tone Switching (Coral, Lavender, Mint, Sky)
    const tonePills = document.querySelectorAll('.tone-pill');
    tonePills.forEach(pill => {
        pill.addEventListener('click', () => {
            tonePills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            const tone = pill.getAttribute('data-tone');
            document.body.setAttribute('data-theme-tone', tone);
        });
    });

});
