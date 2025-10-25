import React from 'react';

interface COGaugeProps {
  value: number;
  maxValue: number;
  status: 'safe' | 'moderate' | 'dangerous';
}

export function COGauge({ value, maxValue, status }: COGaugeProps) {
  const percentage = Math.min((value / maxValue) * 100, 100);
  
  const getStatusColor = () => {
    switch (status) {
      case 'safe': return '#22c55e'; // green-500
      case 'moderate': return '#eab308'; // yellow-500
      case 'dangerous': return '#ef4444'; // red-500
      default: return '#22c55e';
    }
  };

  const strokeColor = getStatusColor();
  const radius = 85;
  const strokeWidth = 12;
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center">
      <svg
        width="200"
        height="200"
        className="transform -rotate-90"
      >
        {/* Background circle */}
        <circle
          cx="100"
          cy="100"
          r={radius}
          stroke="#e5e7eb"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        
        {/* Progress circle */}
        <circle
          cx="100"
          cy="100"
          r={radius}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      
      {/* Risk level indicators */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="text-xs text-muted-foreground mb-1">Risk Level</div>
          <div className={`w-3 h-3 rounded-full mx-auto`} style={{ backgroundColor: strokeColor }} />
        </div>
      </div>
    </div>
  );
}