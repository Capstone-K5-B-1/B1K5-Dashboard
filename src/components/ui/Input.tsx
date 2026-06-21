import React from 'react';
import { cn } from "@/src/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    icon?: React.ReactNode;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, icon, ...props }, ref) => {
        return (
            <div className="relative">
                {icon && (
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground opacity-50">
                        {icon}
                    </div>
                )}
                <input
                    ref={ref}
                    className={cn(
                        "w-full rounded-[6px] border border-border bg-card px-4 py-3 text-base text-foreground placeholder:text-foreground placeholder:opacity-50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all",
                        icon && "pl-10",
                        className
                    )}
                    {...props}
                />
            </div>
        );
    }
);

Input.displayName = 'Input';

export default Input;
