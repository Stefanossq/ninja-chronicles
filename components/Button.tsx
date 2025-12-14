import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'anime';
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', className = '', children, ...props }) => {
  let baseStyles = "px-6 py-2 font-bold uppercase tracking-wider transition-all duration-200 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-orange-500 text-white hover:bg-orange-600 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px]",
    secondary: "bg-gray-800 text-white border-2 border-gray-600 hover:bg-gray-700",
    danger: "bg-red-600 text-white hover:bg-red-700 shadow-lg",
    anime: "bg-gradient-to-r from-blue-600 to-blue-500 text-white border-2 border-white/20 hover:from-blue-500 hover:to-blue-400 shadow-[0_0_15px_rgba(37,99,235,0.5)]"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className} clip-path-polygon`}
      {...props}
    >
      {children}
    </button>
  );
};