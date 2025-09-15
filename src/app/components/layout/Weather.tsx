"use client";

import { useState, useEffect } from "react";
import {
  Sun,
  Cloud,
  CloudSun,
  CloudRain,
  CloudSnow,
  CloudLightning,
  Thermometer,
  Loader,
} from "lucide-react";

// Mapeo de códigos de tiempo de Open-Meteo a íconos y descripciones
const weatherCodeMap: { [key: number]: { icon: React.ElementType; description: string } } = {
  0: { icon: Sun, description: "Despejado" },
  1: { icon: CloudSun, description: "Mayormente despejado" },
  2: { icon: Cloud, description: "Parcialmente nublado" },
  3: { icon: Cloud, description: "Nublado" },
  45: { icon: Cloud, description: "Niebla" },
  48: { icon: Cloud, description: "Niebla con escarcha" },
  51: { icon: CloudRain, description: "Llovizna ligera" },
  53: { icon: CloudRain, description: "Llovizna moderada" },
  55: { icon: CloudRain, description: "Llovizna densa" },
  61: { icon: CloudRain, description: "Lluvia ligera" },
  63: { icon: CloudRain, description: "Lluvia moderada" },
  65: { icon: CloudRain, description: "Lluvia fuerte" },
  71: { icon: CloudSnow, description: "Nieve ligera" },
  73: { icon: CloudSnow, description: "Nieve moderada" },
  75: { icon: CloudSnow, description: "Nieve fuerte" },
  77: { icon: CloudSnow, description: "Granizo" },
  80: { icon: CloudRain, description: "Chubascos ligeros" },
  81: { icon: CloudRain, description: "Chubascos moderados" },
  82: { icon: CloudRain, description: "Chubascos violentos" },
  95: { icon: CloudLightning, description: "Tormenta" },
  96: { icon: CloudLightning, description: "Tormenta con granizo ligero" },
  99: { icon: CloudLightning, description: "Tormenta con granizo fuerte" },
};

export default function Weather() {
  const [temperature, setTemperature] = useState<number | null>(null);
  const [weatherCode, setWeatherCode] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        // Coordenadas de La Asunción, Nueva Esparta
        const lat = 11.03;
        const lon = -63.86;
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

        const response = await fetch(url);
        if (!response.ok) {
          throw new Error("No se pudo obtener la información del tiempo.");
        }
        const data = await response.json();
        
        if (data.current_weather) {
          setTemperature(Math.round(data.current_weather.temperature));
          setWeatherCode(data.current_weather.weathercode);
        } else {
            throw new Error("Formato de respuesta de la API no válido.");
        }

      } catch (err) {
        if (err instanceof Error) {
            setError(err.message);
        } else {
            setError("Ocurrió un error desconocido.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, []);

  if (loading) {
    return (
      <div className="hidden md:flex items-center mr-4 text-sm text-gray-600">
        <Loader className="w-4 h-4 mr-2 animate-spin" />
        <span>Cargando...</span>
      </div>
    );
  }

  if (error || temperature === null || weatherCode === null) {
    // No renderizar nada si hay un error para no interrumpir el layout
    return null;
  }

  const WeatherIcon = weatherCodeMap[weatherCode]?.icon || Cloud;
  const weatherDescription = weatherCodeMap[weatherCode]?.description || 'Tiempo';

  return (
    <div className="hidden md:flex items-center mr-4" title={`Tiempo en La Asunción: ${weatherDescription}`}>
        <span className="text-sm text-gray-700 font-semibold mr-2">La Asunción</span>
      <WeatherIcon className="w-5 h-5 mr-2 text-blue-500" />
      <span className="text-sm text-gray-700 font-semibold">
        {temperature}°C
      </span>
    </div>
  );
}
