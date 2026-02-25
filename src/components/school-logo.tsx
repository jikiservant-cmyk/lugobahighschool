'use client';

import { cn } from '@/lib/utils';
import Image from 'next/image';
import React from 'react';

export const SchoolLogo = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div className={cn('relative', className)} {...props}>
      <Image
        src="/images/Untitled (2).png"
        alt="Nkoowe High School Logo"
        fill
        className="object-contain"
        sizes="128px"
      />
    </div>
  );
};
