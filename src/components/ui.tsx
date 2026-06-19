import React from 'react';

export const Card: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className = '' }) => (
  <div className={`card ${className}`}>{children}</div>
);

export const Button: React.FC<{ children: React.ReactNode, variant?: 'primary' | 'secondary' | 'ghost', className?: string, onClick?: () => void }> = ({ children, variant = 'primary', className = '', onClick }) => (
  <button className={`btn btn-${variant} ${className}`} onClick={onClick}>{children}</button>
);

export const Chip: React.FC<{ text: React.ReactNode, status?: 'healthy' | 'watch' | 'risk' | 'info' | 'neutral', className?: string }> = ({ text, status = 'neutral', className = '' }) => (
  <span className={`chip chip-${status} ${className}`}>{text}</span>
);

export const Sparkline: React.FC<{ data: number[], color: string }> = ({ data, color }) => {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  
  const width = 60;
  const height = 20;
  
  const points = data.map((val, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((val - min) / range) * height;
    return `${x},${y}`;
  }).join(' ');

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ overflow: 'visible' }}>
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        points={points}
      />
    </svg>
  );
};
