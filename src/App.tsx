import React, { useState, useEffect } from "react";
import {
  Search,
  MapPin,
  Cloud,
  Wind,
  Droplets,
  Thermometer,
  Sunrise,
  Sunset,
  Zap,
} from "lucide-react";

// --- Type Definitions ---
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

// --- Custom SVG Icons to match the requested style ---
const SunIcon = ({ size = "w-6 h-6", className = "", animate = false }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`${size} text-yellow-400 ${className} ${
      animate ? "animate-spin" : ""
    }`}
  >
    <circle cx="12" cy="12" r="5" />
    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
  </svg>
);

const MoonIcon = ({ size = "w-6 h-6", className = "", animate = false }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`${size} text-gray-400 ${className} ${
      animate ? "animate-[spin_20s_linear_infinite]" : ""
    }`}
  >
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

const CloudSunIcon = ({
  size = "w-6 h-6",
  className = "",
  animate = false,
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`${size} text-yellow-400 ${className}`}
  >
    <path d="M12 2a4 4 0 0 0-4 4 4 4 0 0 0 4 4" />
    <path d="M19 16a3 3 0 0 0-3-3H7a5 5 0 0 0 0 10h9a3 3 0 0 0 3-3z" />
    <path d="M12 6v-2M12 20v2M5 12H3M21 12h2" />
  </svg>
);

const CloudMoonIcon = ({
  size = "w-6 h-6",
  className = "",
  animate = false,
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`${size} text-gray-400 ${className}`}
  >
    <path d="M12 2a4 4 0 0 0-4 4 4 4 0 0 0 4 4" />
    <path d="M19 16a3 3 0 0 0-3-3H7a5 5 0 0 0 0 10h9a3 3 0 0 0 3-3z" />
    <path d="M10 2a4 4 0 0 1 4 4" />
    <path d="M10 2a4 4 0 0 0-4 4 4 4 0 0 0 4 4" />
  </svg>
);

const CloudRainIcon = ({
  size = "w-6 h-6",
  className = "",
  animate = false,
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`${size} text-blue-400 ${className} ${
      animate ? "animate-bounce" : ""
    }`}
  >
    <path d="M12 2a4 4 0 0 0-4 4 4 4 0 0 0 4 4" />
    <path d="M19 16a3 3 0 0 0-3-3H7a5 5 0 0 0 0 10h9a3 3 0 0 0 3-3z" />
    <path d="M12 2v2M12 22v2M5 12H3M21 12h2" />
    <path d="M16 13l-4 8-4-8z" />
    <path d="M12 6l-2-4" />
    <path d="M12 18l-2 4" />
  </svg>
);

// --- Main Component ---
const WeatherDashboard: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isCelsius, setIsCelsius] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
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

  const [forecast, setForecast] = useState<ForecastDay[]>([
    {
      day: "Friday",
      date: "1 Sep",
      high: 29,
      low: 22,
      condition: "Sunny",
      icon: "sunny",
    },
    {
      day: "Saturday",
      date: "2 Sep",
      high: 22,
      low: 18,
      condition: "Cloudy",
      icon: "cloudy",
    },
    {
      day: "Sunday",
      date: "3 Sep",
      high: 27,
      low: 20,
      condition: "Sunny",
      icon: "sunny",
    },
    {
      day: "Monday",
      date: "4 Sep",
      high: 18,
      low: 12,
      condition: "Rainy",
      icon: "rainy",
    },
    {
      day: "Tuesday",
      date: "5 Sep",
      high: 16,
      low: 10,
      condition: "Cloudy",
      icon: "cloudy",
    },
  ]);

  const [hourlyForecast, setHourlyForecast] = useState<HourlyForecast[]>([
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

  // --- Simulated API Call for Weather Data ---
  const fetchWeatherData = async (location: string) => {
    setIsLoading(true);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    let newCondition = "Sunny";
    let newTemp = 25;
    let newFeelsLike = 23;
    let newHumidity = 50;
    const random = Math.random();

    // Determine condition based on location and randomness
    const lowerCaseLocation = location.toLowerCase();
    if (
      lowerCaseLocation.includes("london") ||
      lowerCaseLocation.includes("united kingdom")
    ) {
      newCondition = random > 0.5 ? "Rainy" : "Cloudy";
      newTemp = random > 0.5 ? 12 : 15;
      newFeelsLike = random > 0.5 ? 10 : 13;
      newHumidity = random > 0.5 ? 85 : 75;
    } else if (
      lowerCaseLocation.includes("new york") ||
      lowerCaseLocation.includes("united states")
    ) {
      newCondition = random > 0.7 ? "Cloudy" : "Sunny";
      newTemp = random > 0.7 ? 20 : 28;
      newFeelsLike = random > 0.7 ? 18 : 26;
      newHumidity = random > 0.7 ? 65 : 45;
    } else if (lowerCaseLocation.includes("seattle")) {
      newCondition = "Rainy";
      newTemp = 14;
      newFeelsLike = 12;
      newHumidity = 90;
    } else if (lowerCaseLocation.includes("tokyo")) {
      newCondition = random > 0.5 ? "Cloudy" : "Rainy";
      newTemp = random > 0.5 ? 20 : 22;
      newFeelsLike = random > 0.5 ? 20 : 22;
      newHumidity = random > 0.5 ? 80 : 70;
    } else {
      // Default or "sunny" location
      newCondition = random > 0.6 ? "Sunny" : "Cloudy";
      newTemp = random > 0.6 ? 25 : 22;
      newFeelsLike = random > 0.6 ? 23 : 20;
      newHumidity = random > 0.6 ? 50 : 60;
    }

    const newWeatherData = {
      location: location.charAt(0).toUpperCase() + location.slice(1),
      temperature: newTemp,
      feelsLike: newFeelsLike,
      condition: newCondition,
      humidity: newHumidity,
      windSpeed: Math.round(Math.random() * 20 + 10),
      visibility: 10,
      uvIndex: Math.round(Math.random() * 10),
      pressure: Math.round(Math.random() * 20 + 1000),
      sunrise: "06:07 AM",
      sunset: "07:57 PM",
    };

    // Simulate hourly forecast based on new data
    const newHourlyForecast = Array.from({ length: 5 }, (_, i) => {
      let hourTemp = newTemp + (Math.random() - 0.5) * 4;
      let hourCondition = newCondition;
      if (Math.random() > 0.8) {
        hourCondition = hourCondition === "Sunny" ? "Cloudy" : "Sunny";
      }
      return {
        time: `${(i * 3 + 12) % 24 < 10 ? "0" : ""}${(i * 3 + 12) % 24}:00`,
        temp: Math.round(hourTemp),
        condition: hourCondition,
        windSpeed: Math.round(Math.random() * 10 + 5),
      };
    });

    setCurrentWeather(newWeatherData);
    setHourlyForecast(newHourlyForecast);
    setIsLoading(false);
  };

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
    const baseClass = `transition-all duration-500`;
    const hour = new Date().getHours();
    const isNight = hour < 6 || hour > 18;

    const lowerCaseCondition = condition.toLowerCase();

    if (
      lowerCaseCondition.includes("rain") ||
      lowerCaseCondition.includes("storm")
    ) {
      return (
        <CloudRainIcon size={size} className={baseClass} animate={isLarge} />
      );
    } else if (lowerCaseCondition.includes("cloudy")) {
      return isNight ? (
        <CloudMoonIcon size={size} className={baseClass} />
      ) : (
        <CloudSunIcon size={size} className={baseClass} />
      );
    } else {
      return isNight ? (
        <MoonIcon size={size} className={baseClass} animate={isLarge} />
      ) : (
        <SunIcon size={size} className={baseClass} animate={isLarge} />
      );
    }
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      fetchWeatherData(searchQuery.trim());
      setSearchQuery("");
    }
  };

  const themeClasses = isDarkMode
    ? {
        background: "bg-gray-950 bg-gradient-to-br from-gray-900 to-black",
        card: "bg-gray-900 border border-gray-800",
        text: "text-white",
        subText: "text-gray-400",
        input:
          "bg-gray-800 text-white placeholder-gray-500 focus:ring-blue-500",
      }
    : {
        background: "bg-gray-100 bg-gradient-to-br from-blue-50 to-white",
        card: "bg-white border border-gray-200",
        text: "text-gray-900",
        subText: "text-gray-500",
        input:
          "bg-gray-200 text-gray-900 placeholder-gray-400 focus:ring-blue-500",
      };

  return (
    <div
      className={`min-h-screen ${themeClasses.background} font-sans transition-colors duration-500 p-4 sm:p-8`}
    >
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes bounce {
          0%, 20%, 53%, 80%, 100% { transform: translateY(0); }
          40%, 43% { transform: translateY(-8px); }
          70% { transform: translateY(-4px); }
          90% { transform: translateY(-2px); }
        }
      `}</style>
      <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
        {/* Header */}
        <header className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <h1 className={`${themeClasses.text} text-xl font-bold`}>
            Weather Dashboard - {currentWeather.location}
          </h1>
          <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-start">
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
                      {getWeatherIcon(day.condition)}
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
              {isLoading ? (
                <div className="flex justify-center items-center h-48">
                  <p className={`${themeClasses.text} text-xl`}>Loading...</p>
                </div>
              ) : (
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
                    {getWeatherIcon(
                      currentWeather.condition,
                      "w-24 h-24",
                      true
                    )}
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
              )}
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
                    className={`flex flex-col flex-shrink-0 items-center text-center p-4 rounded-xl min-w-[100px] transition-all duration-300 ${
                      isDarkMode ? "bg-gray-800" : "bg-gray-200"
                    } ${isDarkMode ? "text-white" : "text-gray-900"} `}
                  >
                    <div className="mb-2 flex justify-center">
                      {getWeatherIcon(hour.condition, "w-10 h-10")}
                    </div>
                    <div className="text-sm font-semibold mb-1">
                      {hour.time}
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
