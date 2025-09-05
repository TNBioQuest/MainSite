import React from 'react';

interface ProgressRingProps {
  progress: number;
  size: number;
  strokeWidth?: number;
  isAnimated?: boolean;
}

export const ProgressRing: React.FC<ProgressRingProps> = ({ 
  progress, 
  size, 
  strokeWidth = 3, 
  isAnimated = false 
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <circle
      cx={size / 2}
      cy={size / 2}
      r={radius}
      fill="none"
      stroke="#3b82f6"
      strokeWidth={strokeWidth}
      strokeDasharray={strokeDasharray}
      strokeDashoffset={strokeDashoffset}
      transform={`rotate(-90 ${size / 2} ${size / 2})`}
      className={`transition-all duration-1000 ease-out ${isAnimated ? 'animate-pulse' : ''}`}
      strokeLinecap="round"
    />
  );
};