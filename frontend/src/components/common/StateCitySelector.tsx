'use client';

import React, { useState, useEffect } from 'react';
import { INDIA_STATES_AND_CITIES, INDIAN_STATES } from '@/lib/constants';

interface StateCitySelectorProps {
  selectedState?: string;
  selectedCity: string;
  onChange: (state: string, city: string) => void;
  className?: string;
  compact?: boolean;
}

export const StateCitySelector: React.FC<StateCitySelectorProps> = ({
  selectedState = '',
  selectedCity,
  onChange,
  className = '',
  compact = false
}) => {
  // Infer initial state from selectedCity if needed
  const findStateForCity = (cityName: string) => {
    if (selectedState && INDIA_STATES_AND_CITIES[selectedState]) return selectedState;
    if (cityName) {
      const q = cityName.toLowerCase();
      for (const [st, cList] of Object.entries(INDIA_STATES_AND_CITIES)) {
        if (cList.some(c => c.toLowerCase() === q || c.toLowerCase().includes(q) || q.includes(c.toLowerCase()))) {
          return st;
        }
      }
    }
    return 'Karnataka';
  };

  const [activeState, setActiveState] = useState<string>(findStateForCity(selectedCity));
  const [cityInput, setCityInput] = useState<string>(selectedCity || 'Bangalore');

  useEffect(() => {
    if (selectedState && INDIA_STATES_AND_CITIES[selectedState]) {
      setActiveState(selectedState);
    } else if (selectedCity) {
      const detected = findStateForCity(selectedCity);
      setActiveState(detected);
      setCityInput(selectedCity);
    }
  }, [selectedCity, selectedState]);

  const handleStateChange = (newState: string) => {
    setActiveState(newState);
    const stateCities = INDIA_STATES_AND_CITIES[newState] || [];
    const defaultCity = stateCities[0] || '';
    setCityInput(defaultCity);
    onChange(newState, defaultCity);
  };

  const handleCityChange = (newCity: string) => {
    setCityInput(newCity);
    onChange(activeState, newCity);
  };

  const citiesList = INDIA_STATES_AND_CITIES[activeState] || [];

  return (
    <div className={`grid ${compact ? 'grid-cols-1 gap-3' : 'grid-cols-1 sm:grid-cols-2 gap-4'} ${className}`}>
      {/* 1. State Selector */}
      <div>
        <label className="block text-xs font-bold mb-1.5">
          State / UT *
        </label>
        <div className="relative">
          <select
            value={activeState}
            onChange={(e) => handleStateChange(e.target.value)}
            className={`w-full ${
              compact ? 'px-3.5 py-2.5 text-xs sm:text-sm' : 'px-4 py-2.5 text-sm'
            } rounded-xl border border-white/20 focus:border-[#D4AF37] outline-none bg-[#161B26] font-medium transition-colors cursor-pointer`}
          >
            {INDIAN_STATES.map((st) => (
              <option key={st} value={st} className="bg-[#161B26] py-1">
                {st}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 2. City Selector */}
      <div>
        <label className="block text-xs font-bold mb-1.5">
          City in {activeState} *
        </label>
        <div className="relative">
          <select
            value={cityInput}
            onChange={(e) => handleCityChange(e.target.value)}
            className={`w-full ${
              compact ? 'px-3.5 py-2.5 text-xs sm:text-sm' : 'px-4 py-2.5 text-sm'
            } rounded-xl border border-white/20 focus:border-[#D4AF37] outline-none bg-[#161B26] font-medium transition-colors cursor-pointer`}
          >
            {citiesList.map((c) => (
              <option key={c} value={c} className="bg-[#161B26] py-1">
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};
