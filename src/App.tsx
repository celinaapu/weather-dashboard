import React, { useState, useEffect } from "react";
import {
  Search,
  MapPin,
  Sun,
  Cloud,
  CloudRain,
  Wind,
  Droplets,
  Thermometer,
  Navigation,
  Sunrise,
  Sunset,
  Zap,
} from "lucide-react";

interface WeatherData {
  location: string;
  temperature: number;
  feelsLike: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  visibility: number;
  uvIndex: number;
  pressure: number;
  sunrise: string;
  sunset: string;
}

interface ForecastDay {
  day: string;
  date: string;
  high: number;
  low: number;
  condition: string;
  icon: string;
}

interface HourlyForecast {
  time: string;
  temp: number;
  condition: string;
  windSpeed: number;
}

const WeatherDashboard: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isCelsius, setIsCelsius] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentTime, setCurrentTime] = useState(new Date());
  const [currentWeather, setCurrentWeather] = useState<WeatherData>({
    location: "Athens",
    temperature: 24,
    feelsLike: 22,
    condition: "Sunny",
    humidity: 41,
    windSpeed: 32,
    visibility: 10,
    uvIndex: 8,
    pressure: 1013,
    sunrise: "06:07 AM",
    sunset: "07:57 PM",
  });

  const [forecast] = useState<ForecastDay[]>([
    {
      day: "Friday",
      date: "1 Sep",
      high: 29,
      low: 22,
      condition: "Sunny",
      icon: "sun",
    },
    {
      day: "Saturday",
      date: "2 Sep",
      high: 22,
      low: 18,
      condition: "Cloudy",
      icon: "cloud",
    },
    {
      day: "Sunday",
      date: "3 Sep",
      high: 27,
      low: 20,
      condition: "Sunny",
      icon: "sun",
    },
    {
      day: "Monday",
      date: "4 Sep",
      high: 18,
      low: 12,
      condition: "Rainy",
      icon: "rain",
    },
    {
      day: "Tuesday",
      date: "5 Sep",
      high: 16,
      low: 10,
      condition: "Cloudy",
      icon: "cloud",
    },
  ]);

  const [hourlyForecast] = useState<HourlyForecast[]>([
    { time: "12:00", temp: 26, condition: "Sunny", windSpeed: 15 },
    { time: "15:00", temp: 27, condition: "Sunny", windSpeed: 12 },
    { time: "18:00", temp: 27, condition: "Cloudy", windSpeed: 10 },
    { time: "21:00", temp: 24, condition: "Rainy", windSpeed: 8 },
    { time: "00:00", temp: 22, condition: "Sunny", windSpeed: 6 },
  ]);

  // Real-time clock update
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Simulate real-time weather updates
  useEffect(() => {
    const weatherTimer = setInterval(() => {
      setCurrentWeather((prev) => ({
        ...prev,
        temperature: prev.temperature + (Math.random() - 0.5) * 0.2,
        humidity: Math.max(
          30,
          Math.min(90, prev.humidity + (Math.random() - 0.5) * 2)
        ),
      }));
    }, 30000);

    return () => clearInterval(weatherTimer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
  };

  const convertTemp = (temp: number) => {
    if (isCelsius) return Math.round(temp);
    return Math.round((temp * 9) / 5 + 32);
  };

  const getTempUnit = () => (isCelsius ? "°C" : "°F");

  const getWeatherIcon = (
    condition: string,
    size: string = "w-6 h-6",
    isLarge: boolean = false
  ) => {
    const baseClass = `${size} transition-all duration-500`;
    const hour = new Date().getHours();
    const isNight = hour < 6 || hour > 18;

    // Determine what icon to show based on condition and time
    const shouldShowRain =
      condition.toLowerCase().includes("rain") ||
      condition.toLowerCase().includes("storm");
    const shouldShowCloud =
      condition.toLowerCase().includes("cloud") && !shouldShowRain;
    const shouldShowSun = !shouldShowRain && !shouldShowCloud;

    if (shouldShowRain) {
      return (
        <CloudRain
          className={`${baseClass} text-blue-400`}
          style={{
            animation: isLarge ? "bounce 1s ease-in-out infinite" : undefined,
          }}
        />
      );
    } else if (shouldShowCloud) {
      return (
        <Cloud
          className={`${baseClass} text-gray-400`}
          style={{
            animation: isLarge ? "float 3s ease-in-out infinite" : undefined,
          }}
        />
      );
    } else {
      return (
        <Sun
          className={`${baseClass} text-yellow-400`}
          style={{
            animation: isLarge ? "spin 8s linear infinite" : undefined,
          }}
        />
      );
    }
  };

  const getCurrentLocation = () => {
    setCurrentWeather((prev) => ({ ...prev, location: "Current Location" }));
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setCurrentWeather((prev) => ({ ...prev, location: searchQuery }));
      setSearchQuery("");
    }
  };

  const themeClasses = isDarkMode
    ? {
        background: "bg-gray-950",
        card: "bg-gray-900 border border-gray-800",
        text: "text-white",
        subText: "text-gray-400",
        input:
          "bg-gray-800 text-white placeholder-gray-500 focus:ring-blue-500",
      }
    : {
        background: "bg-gray-100",
        card: "bg-white border border-gray-200",
        text: "text-gray-900",
        subText: "text-gray-500",
        input:
          "bg-gray-200 text-gray-900 placeholder-gray-400 focus:ring-blue-500",
      };

  return (
    <div
      className={`min-h-screen ${themeClasses.background} font-sans transition-colors duration-500 p-8`}
    >
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes bounce {
          0%, 20%, 53%, 80%, 100% { transform: translateY(0); }
          40%, 43% { transform: translateY(-8px); }
          70% { transform: translateY(-4px); }
          90% { transform: translateY(-2px); }
        }
      `}</style>
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <header className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <h1 className={`${themeClasses.text} text-xl font-bold`}>
            Weather Dashboard - {isDarkMode ? "Black" : "White"} /{" "}
            {isCelsius ? "Celsius" : "Fahrenheit"}
          </h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className={`${themeClasses.subText} text-sm`}>
                Dark Mode
              </span>
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${
                  isDarkMode ? "bg-gray-700" : "bg-gray-300"
                }`}
              >
                <span
                  className={`absolute left-0.5 top-0.5 w-5 h-5 rounded-full transition-transform duration-300 ${
                    isDarkMode
                      ? "translate-x-6 bg-white"
                      : "translate-x-0 bg-gray-900"
                  }`}
                />
              </button>
            </div>
            <div className="flex items-center gap-2">
              <span className={`${themeClasses.subText} text-sm`}>
                {isCelsius ? "°C" : "°F"}
              </span>
              <button
                onClick={() => setIsCelsius(!isCelsius)}
                className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${
                  isCelsius ? "bg-blue-600" : "bg-green-600"
                }`}
              >
                <span
                  className={`absolute left-0.5 top-0.5 w-5 h-5 rounded-full transition-transform duration-300 ${
                    isCelsius
                      ? "translate-x-0 bg-white"
                      : "translate-x-6 bg-white"
                  }`}
                />
              </button>
            </div>
          </div>
        </header>

        {/* Main content grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Left Column: Location & Time and Forecast */}
          <div className="md:col-span-1 lg:col-span-1 space-y-6">
            {/* Location & Time Card */}
            <div className={`rounded-xl p-6 ${themeClasses.card} shadow-lg`}>
              <div className="flex items-center gap-3 mb-2">
                <MapPin className="w-5 h-5 text-red-500" />
                <h2 className={`${themeClasses.text} text-xl font-semibold`}>
                  {currentWeather.location}
                </h2>
              </div>
              <div className={`${themeClasses.text} text-5xl font-extrabold`}>
                {formatTime(currentTime)}
              </div>
              <p className={`${themeClasses.subText} text-lg font-light`}>
                {formatDate(currentTime)}
              </p>
              <div className="mt-4 flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                    placeholder="Search city..."
                    className={`w-full ${themeClasses.input} rounded-md px-4 py-2 pr-10 text-sm focus:outline-none focus:ring-1`}
                  />
                  <Search
                    className={`absolute right-3 top-2.5 w-4 h-4 ${themeClasses.subText} cursor-pointer`}
                    onClick={handleSearch}
                  />
                </div>
                <button
                  onClick={getCurrentLocation}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md font-medium text-sm flex items-center gap-2 transition-colors duration-300"
                >
                  <MapPin className="w-4 h-4" />
                  Current
                </button>
              </div>
            </div>

            {/* 5 Days Forecast Card */}
            <div className={`rounded-xl p-6 ${themeClasses.card} shadow-lg`}>
              <h3 className={`${themeClasses.text} font-semibold text-lg mb-4`}>
                5 Days Forecast:
              </h3>
              <div className="space-y-3">
                {forecast.map((day, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3 min-w-[120px]">
                      {getWeatherIcon(day.icon)}
                      <div className={`${themeClasses.text} font-medium`}>
                        {day.day}
                      </div>
                    </div>
                    <div
                      className={`${themeClasses.subText} text-sm flex-1 text-center`}
                    >
                      {day.date}
                    </div>
                    <div className="flex items-center justify-end gap-3 min-w-[80px]">
                      <div className={`${themeClasses.text} font-medium`}>
                        {convertTemp(day.high)}
                        {getTempUnit()}
                      </div>
                      <div className={`${themeClasses.subText} text-sm`}>
                        {convertTemp(day.low)}
                        {getTempUnit()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Center Column: Current Weather Details */}
          <div className="md:col-span-1 lg:col-span-2 space-y-6">
            <div className={`rounded-xl p-6 ${themeClasses.card} shadow-lg`}>
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                {/* Temperature Section */}
                <div className="flex flex-col items-center md:items-start text-center md:text-left">
                  <div
                    className={`text-6xl font-extrabold ${themeClasses.text} mb-1`}
                  >
                    {convertTemp(currentWeather.temperature)}
                    {getTempUnit()}
                  </div>
                  <div className={`${themeClasses.subText} text-lg`}>
                    Feels like {convertTemp(currentWeather.feelsLike)}
                    {getTempUnit()}
                  </div>
                </div>

                {/* Weather Icon & Condition */}
                <div className="flex flex-col items-center text-center">
                  {getWeatherIcon(currentWeather.condition, "w-24 h-24", true)}
                  <div
                    className={`${themeClasses.text} font-semibold text-xl mt-3`}
                  >
                    {currentWeather.condition}
                  </div>
                </div>

                {/* Right Stats */}
                <div className="grid grid-cols-2 gap-4 flex-grow max-w-sm">
                  <div className="flex items-center gap-2">
                    <Droplets className="w-6 h-6 text-blue-500" />
                    <div>
                      <div className={`text-xs ${themeClasses.subText}`}>
                        Humidity
                      </div>
                      <div
                        className={`text-sm font-semibold ${themeClasses.text}`}
                      >
                        {Math.round(currentWeather.humidity)}%
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Wind className="w-6 h-6 text-blue-500" />
                    <div>
                      <div className={`text-xs ${themeClasses.subText}`}>
                        Wind Speed
                      </div>
                      <div
                        className={`text-sm font-semibold ${themeClasses.text}`}
                      >
                        {currentWeather.windSpeed} km/h
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Thermometer className="w-6 h-6 text-blue-500" />
                    <div>
                      <div className={`text-xs ${themeClasses.subText}`}>
                        UV Index
                      </div>
                      <div
                        className={`text-sm font-semibold ${themeClasses.text}`}
                      >
                        {currentWeather.uvIndex}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Zap className="w-6 h-6 text-yellow-500" />
                    <div>
                      <div className={`text-xs ${themeClasses.subText}`}>
                        Pressure
                      </div>
                      <div
                        className={`text-sm font-semibold ${themeClasses.text}`}
                      >
                        {currentWeather.pressure} hPa
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-gray-700/50 flex flex-col sm:flex-row gap-4 justify-between">
                <div className="flex items-center gap-3">
                  <Sunrise className="w-6 h-6 text-orange-500" />
                  <div>
                    <div className={`text-xs ${themeClasses.subText}`}>
                      Sunrise
                    </div>
                    <div className={`text-sm font-medium ${themeClasses.text}`}>
                      {currentWeather.sunrise}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Sunset className="w-6 h-6 text-orange-600" />
                  <div>
                    <div className={`text-xs ${themeClasses.subText}`}>
                      Sunset
                    </div>
                    <div className={`text-sm font-medium ${themeClasses.text}`}>
                      {currentWeather.sunset}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Hourly Forecast Card */}
            <div className={`rounded-xl p-6 ${themeClasses.card} shadow-lg`}>
              <h3 className={`${themeClasses.text} font-semibold text-lg mb-4`}>
                Hourly Forecast:
              </h3>
              <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-transparent">
                {hourlyForecast.map((hour, index) => (
                  <div
                    key={index}
                    className={`flex-shrink-0 text-center p-4 rounded-xl min-w-[100px] transition-all duration-300 ${
                      isDarkMode ? "bg-gray-800" : "bg-gray-200"
                    } ${isDarkMode ? "text-white" : "text-gray-900"} `}
                  >
                    <div className="text-sm font-semibold mb-2">
                      {hour.time}
                    </div>
                    <div className="mb-2 flex justify-center">
                      {getWeatherIcon(hour.condition, "w-8 h-8")}
                    </div>
                    <div className="text-xl font-bold mb-1">
                      {convertTemp(hour.temp)}
                      {getTempUnit()}
                    </div>
                    <div className="text-xs text-gray-500">
                      {hour.windSpeed} km/h
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherDashboard;
