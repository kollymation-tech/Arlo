import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'full';
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', size = 'md', isLoading, children, ...props }, ref) => {
    
    const baseStyles = "inline-flex items-center justify-center font-bold tracking-widest uppercase transition-colors focus:outline-none disabled:opacity-50 disabled:pointer-events-none text-[10px]";
    
    const variants = {
      primary: "bg-black text-white hover:bg-gray-900",
      secondary: "bg-gray-100 text-black hover:bg-gray-200",
      outline: "border border-black text-black hover:bg-black hover:text-white",
      ghost: "bg-transparent text-black hover:opacity-50"
    };

    const sizes = {
      sm: "py-2 px-4",
      md: "py-4 px-10",
      lg: "py-5 px-12",
      full: "py-4 w-full"
    };

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        disabled={isLoading || props.disabled}
        {...props}
      >
        {isLoading ? (
          <span className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
        ) : null}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
