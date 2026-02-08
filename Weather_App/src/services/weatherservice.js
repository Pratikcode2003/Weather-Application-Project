import { DateTime } from "luxon";

const API_KEY = "6894139ccca041258b783507251809";   // 👈 replace with your key
const BASE_URL = "https://api.weatherapi.com/v1";

const getWeatherData = (endpoint, searchParams) => {
    const url = new URL(`${BASE_URL}/${endpoint}.json`);

    if (searchParams.lat && searchParams.lon) {
        searchParams.q = `${searchParams.lat},${searchParams.lon}`;
        delete searchParams.lat;
        delete searchParams.lon;
    }

    url.search = new URLSearchParams({ ...searchParams, key: API_KEY });
    return fetch(url).then((resp) => resp.json());
};

const formatCurrentWeather = (data, units = "metric") => {
    const {
        location: { name, country, lat, lon, localtime_epoch },
        current: {
            temp_c,
            feelslike_c,
            temp_f,
            feelslike_f,
            humidity,
            wind_kph,
            condition: { text: details, icon },
        },
    } = data;

    return {
        name,
        country,
        lat,
        lon,
        dt: localtime_epoch,
        temp: units === "metric" ? temp_c : temp_f,
        feels_like: units === "metric" ? feelslike_c : feelslike_f,
        humidity,
        speed: wind_kph,
        details,
        icon,
    };
};


const formatForecastWeather = (data) => {
    const {
        forecast: { forecastday },
        location: { tz_id },
    } = data;

    // Daily forecast
    const daily = forecastday.map((d) => ({
        title: formatToLocalTime(d.date_epoch, tz_id, "ccc"),
        temp: d.day.avgtemp_c,
        icon: d.day.condition.icon,
    }));

    // Hourly forecast (next 5 hours from first day)
    const hourly = forecastday[0].hour.slice(0, 5).map((h) => ({
        title: formatToLocalTime(h.time_epoch, tz_id, "hh:mm a"),
        temp: h.temp_c,
        icon: h.condition.icon,
    }));

    return { daily, hourly, timezone: tz_id };
};

const getFormattedWeatherData = async (searchParams) => {
    const { units = "metric", ...rest } = searchParams;

    // Current weather
    const currentData = await getWeatherData("current", rest);
    const formattedCurrentWeather = formatCurrentWeather(currentData, units);

    // Forecast weather
    const forecastData = await getWeatherData("forecast", {
        ...rest,
        days: 3,
        aqi: "no",
        alerts: "no",
    });
    const formattedForecastWeather = formatForecastWeather(forecastData);

    return { ...formattedCurrentWeather, ...formattedForecastWeather };
};


const formatToLocalTime = (
    secs,
    zone,
    format = "cccc, dd LLL yyyy' | Local time: 'hh:mm a"
) =>
    DateTime.fromSeconds(secs)
        .setZone(zone)
        .toFormat(format);


const iconUrlFromCode = (iconPath) => `https:${iconPath}`;

export default getFormattedWeatherData;
export { formatToLocalTime, iconUrlFromCode };