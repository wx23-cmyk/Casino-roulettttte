
import React from 'react';
import { Prize } from '../types';

interface RouletteWheelProps {
  prizes: Prize[];
  rotation: number;
  isSpinning: boolean;
}

const RouletteWheel: React.FC<RouletteWheelProps> = ({ prizes, rotation, isSpinning }) => {
  const size = 500;
  const center = size / 2;
  const radius = center - 20;

  // Calculate paths for slices
  const renderSlices = () => {
    const sliceAngle = 360 / prizes.length;
    return prizes.map((prize, index) => {
      const startAngle = index * sliceAngle;
      const endAngle = (index + 1) * sliceAngle;
      
      const x1 = center + radius * Math.cos((Math.PI * (startAngle - 90)) / 180);
      const y1 = center + radius * Math.sin((Math.PI * (startAngle - 90)) / 180);
      const x2 = center + radius * Math.cos((Math.PI * (endAngle - 90)) / 180);
      const y2 = center + radius * Math.sin((Math.PI * (endAngle - 90)) / 180);

      const largeArcFlag = sliceAngle > 180 ? 1 : 0;
      const pathData = `M ${center} ${center} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;

      // Calculate label position
      const labelAngle = startAngle + sliceAngle / 2;
      const labelRadius = radius * 0.7;
      const lx = center + labelRadius * Math.cos((Math.PI * (labelAngle - 90)) / 180);
      const ly = center + labelRadius * Math.sin((Math.PI * (labelAngle - 90)) / 180);

      return (
        <g key={prize.id}>
          <path 
            d={pathData} 
            fill={prize.color} 
            stroke="#ffffff" 
            strokeWidth="2"
          />
          <text
            x={lx}
            y={ly}
            fill={prize.color === "#FFD700" ? "#000" : "#fff"}
            fontSize="18"
            fontWeight="bold"
            textAnchor="middle"
            alignmentBaseline="middle"
            transform={`rotate(${labelAngle}, ${lx}, ${ly})`}
            className="select-none font-sans"
          >
            {prize.name}
          </text>
        </g>
      );
    });
  };

  // Decorative bulb lights around the wheel
  const renderBulbs = () => {
    const bulbs = 24;
    const bulbRadius = radius + 10;
    const result = [];
    for (let i = 0; i < bulbs; i++) {
      const angle = (i * 360) / bulbs;
      const bx = center + bulbRadius * Math.cos((Math.PI * (angle - 90)) / 180);
      const by = center + bulbRadius * Math.sin((Math.PI * (angle - 90)) / 180);
      result.push(
        <circle 
          key={i} 
          cx={bx} 
          cy={by} 
          r="4" 
          fill="#FFF" 
          className={isSpinning ? "animate-pulse" : "glow-effect"} 
        />
      );
    }
    return result;
  };

  return (
    <div className="relative group">
      {/* Pointer (The fixed triangle at the top) */}
      <div className="absolute top-[-30px] left-1/2 transform -translate-x-1/2 z-20">
        <div className="w-10 h-10 bg-white border-4 border-[#FFD700] rounded-t-full shadow-lg" style={{ clipPath: 'polygon(50% 100%, 0 0, 100% 0)' }}></div>
      </div>

      {/* Main Wheel Container */}
      <div 
        className="rounded-full shadow-[0_0_50px_rgba(255,215,0,0.3)] border-[12px] border-[#3d2b1f] overflow-hidden"
        style={{ width: size, height: size }}
      >
        <svg
          viewBox={`0 0 ${size} ${size}`}
          width={size}
          height={size}
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: 'transform 5s cubic-bezier(0.15, 0, 0.15, 1)', // Realistic deceleration
          }}
          className="rounded-full"
        >
          {/* Wheel Background */}
          <circle cx={center} cy={center} r={radius} fill="#333" />
          
          {/* Slices */}
          {renderSlices()}
          
          {/* Inner decorative circle */}
          <circle cx={center} cy={center} r="30" fill="#3d2b1f" stroke="#FFD700" strokeWidth="4" />
          <circle cx={center} cy={center} r="20" fill="#D40000" />
          
          {/* Bulbs */}
          {renderBulbs()}
        </svg>
      </div>

      {/* Outer Golden Ring Decoration */}
      <div className="absolute inset-[-15px] border-8 border-double border-[#FFD700] rounded-full opacity-50 pointer-events-none"></div>
    </div>
  );
};

export default RouletteWheel;
