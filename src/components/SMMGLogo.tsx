import React from 'react';

interface SMMGLogoProps {
  className?: string;
  size?: number;
}

export default function SMMGLogo({ className, size = 40 }: SMMGLogoProps) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 200 200" 
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer Yellow Ring */}
      <circle cx="100" cy="100" r="98" fill="#FFC107" />
      
      {/* Ring Borders */}
      <circle cx="100" cy="100" r="98" fill="none" stroke="#2E7D32" strokeWidth="2" />
      <circle cx="100" cy="100" r="78" fill="none" stroke="#2E7D32" strokeWidth="2" />
      
      {/* Inner White Circle */}
      <circle cx="100" cy="100" r="78" fill="white" />

      {/* Circular Text */}
      <defs>
        <path id="textCircle" d="M 100, 100 m -88, 0 a 88,88 0 1,1 176,0 a 88,88 0 1,1 -176,0" />
      </defs>
      <text fill="#000" fontSize="10.5" fontWeight="900" letterSpacing="0.5" fontFamily="sans-serif">
        <textPath xlinkHref="#textCircle" startOffset="0%">
          SORSOGON MEDICAL MISSION GROUP HOSPITAL AND HEALTH SERVICES COOPERATIVE • 1994 • 
        </textPath>
      </text>

      {/* Central Interlinked Loops (Red, Yellow, Green, Blue) */}
      <g transform="translate(100, 100) scale(0.9)">
        {/* Simplified professional recreation of the intertwined symbol */}
        {/* Red Loop */}
        <path d="M -50 -10 C -70 -10, -70 30, -50 30 C -35 30, -20 10, 0 0" fill="none" stroke="#D32F2F" strokeWidth="8" strokeLinecap="round" />
        {/* Yellow/Green diagonal transition */}
        <path d="M 0 0 L 10 -15" fill="none" stroke="#FBC02D" strokeWidth="8" strokeLinecap="round" />
        <path d="M 10 -15 L 20 0" fill="none" stroke="#388E3C" strokeWidth="8" strokeLinecap="round" />
        {/* Blue Loop */}
        <path d="M 20 0 C 40 10, 70 30, 50 30 C 35 30, 35 -10, 50 -10" fill="none" stroke="#1976D2" strokeWidth="8" strokeLinecap="round" />
      </g>
    </svg>
  );
}
