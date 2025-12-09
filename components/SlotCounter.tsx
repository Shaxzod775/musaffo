import React, { useEffect, useState, useRef } from 'react';

interface SlotCounterProps {
  value: number;
  duration?: number;
  delay?: number;
  color?: string;
}

export const SlotCounter: React.FC<SlotCounterProps> = ({ value, duration = 1500, delay = 0, color = 'bg-purple-400' }) => {
  const [displayValue, setDisplayValue] = useState(value); // Start with actual value, no animation
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Just set the value directly without animation
    setDisplayValue(value);
  }, [value]);

  // Разбиваем число на отдельные цифры
  const digits = displayValue.toString().padStart(3, '0').split('');
  const isTransparent = color === 'bg-transparent';

  return (
    <div ref={containerRef} className="flex gap-0.5">
      {digits.map((digit, index) => (
        <div
          key={index}
          className={`relative ${isTransparent ? 'w-12 h-16' : 'w-5 h-7'} ${color} ${isTransparent ? '' : 'rounded-md overflow-hidden shadow-sm'}`}
        >
          <div
            className={`absolute inset-0 flex items-center justify-center ${isTransparent ? 'text-5xl' : 'text-base'} font-bold ${isTransparent ? 'text-white' : 'text-white'}`}
          >
            {digit}
          </div>
          {/* Glare effect */}
          {!isTransparent && <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />}
        </div>
      ))}
    </div>
  );
};
