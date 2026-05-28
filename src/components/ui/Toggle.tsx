"use client";

import React from 'react';
import { cn } from "@/src/utils";

interface ToggleProps extends React.InputHTMLAttributes<HTMLInputElement> {
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
}

const Toggle = React.forwardRef<HTMLInputElement, ToggleProps>(
    ({ className, checked, onCheckedChange, ...props }, ref) => {
        return (
            <label className="relative inline-flex items-center cursor-pointer select-none">
                <input
                    type="checkbox"
                    ref={ref}
                    checked={checked}
                    onChange={(e) => onCheckedChange(e.target.checked)}
                    className="sr-only peer"
                    {...props}
                />
                <div className={cn(
                    "w-9 h-5 bg-white/80 rounded-full peer peer-focus:outline-none " +
                    "after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:shadow-sm after:rounded-full after:h-4 after:w-4 after:transition-all " +
                    "peer-checked:after:translate-x-[16px] peer-checked:bg-success transition-all duration-200",
                    className
                )} />
            </label>
        );
    }
);

Toggle.displayName = 'Toggle';

export default Toggle;
