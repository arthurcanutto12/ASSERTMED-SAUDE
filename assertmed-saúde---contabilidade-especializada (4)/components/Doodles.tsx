import React from 'react';

interface DoodleProps {
  className?: string;
  color?: string;
}

// Doodle de Seta de Crescimento (Growth Arrow)
export const DoodleArrow: React.FC<DoodleProps> = ({ className = "", color = "currentColor" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10,90 Q30,85 45,60 T90,20" />
    <path d="M70,20 L90,20 L90,40" />
  </svg>
);

// Doodle de Moedas (Coins)
export const DoodleCoins: React.FC<DoodleProps> = ({ className = "", color = "currentColor" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {/* Bottom Coin */}
    <ellipse cx="50" cy="80" rx="25" ry="10" />
    <path d="M25,80 L25,65 Q50,85 75,65 L75,80" />
    {/* Middle Coin */}
    <ellipse cx="50" cy="65" rx="25" ry="10" />
    <path d="M25,65 L25,50 Q50,70 75,50 L75,65" />
    {/* Top Coin */}
    <ellipse cx="50" cy="50" rx="25" ry="10" />
    <path d="M45,45 L45,55 M55,45 L55,55 M50,42 L50,58" /> {/* Dollar sign hint */}
  </svg>
);

// Doodle de Gráfico (Chart)
export const DoodleChart: React.FC<DoodleProps> = ({ className = "", color = "currentColor" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10,10 L10,90 L90,90" /> {/* Axis */}
    <path d="M20,90 L20,60 L35,60 L35,90" /> {/* Bar 1 */}
    <path d="M45,90 L45,40 L60,40 L60,90" /> {/* Bar 2 */}
    <path d="M70,90 L70,20 L85,20 L85,90" /> {/* Bar 3 */}
    <path d="M20,50 Q45,30 85,10" strokeDasharray="4 4" /> {/* Trend line */}
  </svg>
);

// Doodle de Alvo (Target)
export const DoodleTarget: React.FC<DoodleProps> = ({ className = "", color = "currentColor" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="50" cy="50" r="40" />
    <circle cx="50" cy="50" r="25" />
    <circle cx="50" cy="50" r="10" />
    {/* Arrow hitting target */}
    <path d="M85,15 L55,45" />
    <path d="M85,15 L75,15 M85,15 L85,25" />
    <path d="M90,10 L80,20" />
  </svg>
);

// Doodle de Calculadora (Calculator)
export const DoodleCalculator: React.FC<DoodleProps> = ({ className = "", color = "currentColor" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="20" y="10" width="60" height="80" rx="5" />
    <rect x="30" y="20" width="40" height="20" rx="2" /> {/* Screen */}
    {/* Buttons */}
    <rect x="30" y="50" width="10" height="10" rx="1" />
    <rect x="45" y="50" width="10" height="10" rx="1" />
    <rect x="60" y="50" width="10" height="10" rx="1" />
    
    <rect x="30" y="65" width="10" height="10" rx="1" />
    <rect x="45" y="65" width="10" height="10" rx="1" />
    <rect x="60" y="65" width="10" height="10" rx="1" />
    
    <rect x="30" y="80" width="25" height="10" rx="1" />
    <rect x="60" y="80" width="10" height="10" rx="1" />
  </svg>
);

// Doodle de Brilho/Ideia (Sparkle)
export const DoodleSparkle: React.FC<DoodleProps> = ({ className = "", color = "currentColor" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M50,10 L50,30" />
    <path d="M50,70 L50,90" />
    <path d="M10,50 L30,50" />
    <path d="M70,50 L90,50" />
    <path d="M22,22 L36,36" />
    <path d="M64,64 L78,78" />
    <path d="M78,22 L64,36" />
    <path d="M22,78 L36,64" />
  </svg>
);