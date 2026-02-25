'use client';

import { cn } from '@/lib/utils';
import Image from 'next/image';
import React from 'react';

export const SchoolLogo = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div className={cn('', className)} {...props}>
      <Image
        src="/images/Untitled (2).png"
        alt="Nkoowe High School Logo"
        width={128}
        height={128}
        className="h-full w-auto object-contain"
        sizes="(max-height: 80px) 64px, 128px"
        priority
      />
    </div>
  );
};
