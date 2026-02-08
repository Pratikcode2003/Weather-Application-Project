import React, { useState, useEffect } from 'react';
import TopButtons from './Component/TopButtons';
import Inputs from './Component/Inputs';
import TimeAndLocation from './Component/TimeAndLocation';
import TemperatureAndDetails from './Component/TemperatureAndDetails';
import Forecast from './Component/Forecast';
import getFormattedWeatherData from './services/weatherservice';
import { ToastContainer, Zoom, toast } from 'react-toastify';

function App() {
  const [query, setQuery] = useState({ q: "Pune" });
  const [units, setUnits] = useState("metric");
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    const fetchWeather = async () => {
      const message= query.q ? query.q : "Current location"
      toast.info("Fetching weather for "+message)
      await getFormattedWeatherData({ ...query, units })
        .then((data) => { 
          toast.success(`Successfully fetched weather for ${data.name}, ${data.country}`)
          setWeather(data);
          console.log(data);
        })
        .catch((err) => console.error(err));
    };
    fetchWeather();
  }, [query, units]);

  return (
    <div className="min-h-screen w-full flex justify-center items-start py-6">
      {/* Glass Effect Card */}
      <div className="relative mx-auto max-w-screen-md rounded-xl p-6 
                      bg-white/22 backdrop-blur-3xl border border-white/20 shadow-xl w-full">
        <TopButtons setQuery={setQuery} />
        <Inputs setQuery={setQuery} units={units} setUnits={setUnits} />

        {weather && (
          <div>
            <TimeAndLocation weather={weather} />
            <TemperatureAndDetails weather={weather} />
            <Forecast title={"Hourly forecast"} items={weather.hourly} />
            <Forecast title={"Daily forecast"} items={weather.daily} />
          </div>
        )}
      </div>
      <ToastContainer autoClose={5000} theme='colored' transition={Zoom}  newestOnTop={true}/>
    </div>
  );
}

export default App;
