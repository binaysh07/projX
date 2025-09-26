import React from 'react';

const MandalaBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Large Hero Mandala */}
      <div className="absolute -top-32 -right-32 w-96 h-96 opacity-5">
        <svg
          viewBox="0 0 400 400"
          className="w-full h-full text-primary"
          fill="currentColor"
        >
          <defs>
            <pattern id="mandala-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle cx="50" cy="50" r="2" />
              <circle cx="25" cy="25" r="1" />
              <circle cx="75" cy="25" r="1" />
              <circle cx="25" cy="75" r="1" />
              <circle cx="75" cy="75" r="1" />
            </pattern>
          </defs>
          
          {/* Outer ring */}
          <circle cx="200" cy="200" r="180" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.3" />
          <circle cx="200" cy="200" r="160" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.4" />
          <circle cx="200" cy="200" r="140" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
          
          {/* Petal patterns */}
          {[...Array(8)]?.map((_, i) => {
            const angle = (i * 45) * (Math.PI / 180);
            const x1 = 200 + Math.cos(angle) * 120;
            const y1 = 200 + Math.sin(angle) * 120;
            const x2 = 200 + Math.cos(angle + 0.5) * 100;
            const y2 = 200 + Math.sin(angle + 0.5) * 100;
            const x3 = 200 + Math.cos(angle - 0.5) * 100;
            const y3 = 200 + Math.sin(angle - 0.5) * 100;
            
            return (
              <path
                key={i}
                d={`M 200 200 Q ${x2} ${y2} ${x1} ${y1} Q ${x3} ${y3} 200 200`}
                fill="currentColor"
                opacity="0.1"
              />
            );
          })}
          
          {/* Inner decorative elements */}
          {[...Array(12)]?.map((_, i) => {
            const angle = (i * 30) * (Math.PI / 180);
            const x = 200 + Math.cos(angle) * 80;
            const y = 200 + Math.sin(angle) * 80;
            
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="3"
                fill="currentColor"
                opacity="0.2"
              />
            );
          })}
          
          {/* Center circle */}
          <circle cx="200" cy="200" r="20" fill="currentColor" opacity="0.1" />
          <circle cx="200" cy="200" r="10" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.3" />
        </svg>
      </div>
      {/* Small Accent Mandala */}
      <div className="absolute -bottom-16 -left-16 w-48 h-48 opacity-3">
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full text-secondary"
          fill="currentColor"
        >
          {/* Simple geometric pattern */}
          <circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.4" />
          <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
          
          {[...Array(6)]?.map((_, i) => {
            const angle = (i * 60) * (Math.PI / 180);
            const x1 = 100 + Math.cos(angle) * 40;
            const y1 = 100 + Math.sin(angle) * 40;
            const x2 = 100 + Math.cos(angle) * 70;
            const y2 = 100 + Math.sin(angle) * 70;
            
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="currentColor"
                strokeWidth="1"
                opacity="0.3"
              />
            );
          })}
          
          <circle cx="100" cy="100" r="8" fill="currentColor" opacity="0.2" />
        </svg>
      </div>
      {/* Floating particles */}
      <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-accent rounded-full opacity-20 animate-pulse-subtle"></div>
      <div className="absolute top-3/4 right-1/3 w-1 h-1 bg-primary rounded-full opacity-30 animate-pulse-subtle" style={{ animationDelay: '0.5s' }}></div>
      <div className="absolute top-1/2 left-1/6 w-1.5 h-1.5 bg-secondary rounded-full opacity-25 animate-pulse-subtle" style={{ animationDelay: '1s' }}></div>
    </div>
  );
};

export default MandalaBackground;