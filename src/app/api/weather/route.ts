// src/app/api/weather/route.ts
import { NextResponse } from 'next/server';

const LATITUDE = 11.03;
const LONGITUDE = -63.86;
// Using `current` instead of `current_weather` to get more detailed fields
const WEATHER_API_URL = `https://api.open-meteo.com/v1/forecast?latitude=${LATITUDE}&longitude=${LONGITUDE}&current=temperature_2m,weather_code`;

export async function GET() {
  try {
    const response = await fetch(WEATHER_API_URL, {
      next: { revalidate: 1800 }, // Revalidate every 30 minutes
    });

    if (!response.ok) {
      console.error("Weather API response not OK", { status: response.status, statusText: response.statusText });
      return new NextResponse('Error fetching weather data from external API', { status: response.status });
    }

    const data = await response.json();

    if (!data || !data.current) {
        console.error("Invalid weather data structure from API", { data });
        return new NextResponse('Invalid data structure from weather API', { status: 500 });
    }

    const weatherData = {
      temperature: Math.round(data.current.temperature_2m),
      weatherCode: data.current.weather_code,
    };

    return NextResponse.json(weatherData);
  } catch (error) {
    console.error('❌ Error in weather API route:', error);
    return new NextResponse('Internal error fetching weather data', { status: 500 });
  }
}
