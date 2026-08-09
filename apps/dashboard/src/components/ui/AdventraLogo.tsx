
import React from 'react';
import { cn } from '@/lib/utils';

interface AdventraLogoProps {
    className?: string;
    textClassName?: string;
}

export function AdventraLogo({ className, textClassName }: AdventraLogoProps) {
    return (
        <div className={cn("relative w-48 h-auto", className)}>
            <img
                src="/adventra-logo-new.png"
                alt="Adventra"
                className="w-full h-full object-contain"
            />
        </div>
    );
}
