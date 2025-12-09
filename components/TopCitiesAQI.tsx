import React, { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { SlotCounter } from './SlotCounter';

interface CityAQI {
  rank: number;
  city: string;
  country: string;
  aqi: number;
  flag: string;
}

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'https://musaffo-backend-266356020989.us-central1.run.app';

export const TopCitiesAQI: React.FC = () => {
  const { t } = useLanguage();
  const [cities, setCities] = useState<CityAQI[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAirQuality = async () => {
      try {
        const response = await fetch(`${BACKEND_URL}/api/air-quality`);
        if (response.ok) {
          const data = await response.json();
          setCities(data);
        }
      } catch (error) {
        console.error('Error fetching air quality:', error);
        // Fallback данные
        setCities([
          { rank: 1, city: "Tashkent", country: "Uzbekistan", aqi: 247, flag: "🇺🇿" },
          { rank: 2, city: "Lahore", country: "Pakistan", aqi: 195, flag: "🇵🇰" },
          { rank: 3, city: "Dhaka", country: "Bangladesh", aqi: 167, flag: "🇧🇩" },
          { rank: 4, city: "Delhi", country: "India", aqi: 165, flag: "🇮🇳" },
          { rank: 5, city: "Bishkek", country: "Kyrgyzstan", aqi: 162, flag: "🇰🇬" },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchAirQuality();
    // Обновляем каждые 10 минут
    const interval = setInterval(fetchAirQuality, 10 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const getAQIColor = (aqi: number): string => {
    if (aqi >= 201) return 'bg-purple-400';
    if (aqi >= 151) return 'bg-red-400';
    return 'bg-red-400';
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl p-3 shadow-md">
        <div className="animate-pulse space-y-2">
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className="h-8 bg-slate-100 rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-3 shadow-md border border-slate-100">
      <div className="flex justify-between items-center mb-3 pb-2 border-b border-slate-100">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
          # CITY
        </h3>
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
          AQI США
        </h3>
      </div>

      <div className="space-y-2">
        {cities.map((city) => {
          const cityKey = `cities.${city.city}`;
          const translatedName = t(cityKey);
          const displayName = translatedName !== cityKey ? translatedName : `${city.city}, ${city.country}`;

          return (
            <div
              key={city.rank}
              className="flex items-center gap-2"
            >
              {/* Rank */}
              <div className="flex-shrink-0 w-4 text-center">
                <span className="text-slate-400 font-semibold text-sm">{city.rank}</span>
              </div>

              {/* Flag */}
              <div className="flex-shrink-0 w-8 h-5 flex items-center justify-center text-lg">
                {city.flag}
              </div>

              {/* City Name */}
              <div className="flex-1">
                <span className="text-slate-600 font-medium text-sm">
                  {displayName}
                </span>
              </div>

              {/* AQI Value - Slot Counter Animation */}
              <div className="flex-shrink-0">
                <SlotCounter
                  value={city.aqi}
                  duration={1500}
                  delay={city.rank * 150}
                  color={getAQIColor(city.aqi)}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};


