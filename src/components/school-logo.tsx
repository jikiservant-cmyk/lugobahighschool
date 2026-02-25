'use client';

import { cn } from '@/lib/utils';
import React from 'react';

export const SchoolLogo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('text-foreground', className)}
      {...props}
    >
      <defs>
        <path
          id="arc"
          d="M 20 70 A 80 80, 0, 0, 1, 180 70"
          fill="none"
        />
        <path
          id="ribbon"
          d="M 35 170 C 70 185, 130 185, 165 170"
          fill="none"
        />
      </defs>

      {/* School Name */}
      <text
        className="font-headline uppercase"
        style={{ fontSize: '20px', letterSpacing: '2px' }}
        fill="currentColor"
        textAnchor="middle"
      >
        <textPath href="#arc" startOffset="50%">
          Nkoowe High School
        </textPath>
      </text>

      {/* Shield */}
      <g transform="translate(0, -10)">
        <path
          d="M100, 165 C100,165 40,145 40,100 V60 L100,40 L160,60 V100 C160,145 100,165 100,165 Z"
          stroke="currentColor"
          strokeWidth="4"
          fill="hsl(var(--background))"
        />
        <line x1="40" y1="100" x2="160" y2="100" stroke="currentColor" strokeWidth="3" />

        {/* Sun */}
        <g transform="translate(100, 75)">
          <circle r="12" fill="currentColor" />
          <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M0 -14 v-5 M0 14 v5 M-14 0 h-5 M14 0 h5" />
            <path d="M-10 -10 l-4 -4 M10 10 l4 4 M-10 10 l-4 -4 M10 -10 l4 4" />
          </g>
        </g>
        
        {/* Book and Pen */}
        <g transform="translate(100, 125)">
          <path d="M-25 -12 h50 v24 h-50 z" stroke="currentColor" strokeWidth="3" fill="hsl(var(--background))" />
          <line x1="0" y1="-12" x2="0" y2="12" stroke="currentColor" strokeWidth="2" />
          <g transform="rotate(-15)">
            <rect x="-28" y="-2" width="56" height="4" fill="currentColor" />
            <path d="M28 -2 L33 0 L28 2 Z" fill="currentColor" />
          </g>
        </g>
      </g>
      
      {/* Ribbon */}
      <path d="M30 168 L35 180 L165 180 L170 168" stroke="currentColor" strokeWidth="4" fill="hsl(var(--background))" />
      <path d="M35 180 C 70 195, 130 195, 165 180" stroke="currentColor" strokeWidth="4" fill="none" />
       <text
        className="font-headline uppercase"
        style={{ fontSize: '12px', letterSpacing: '1px' }}
        fill="currentColor"
        textAnchor="middle"
      >
        <textPath href="#ribbon" startOffset="50%">
          Determined to Succeed
        </textPath>
      </text>
    </svg>
  );
};
