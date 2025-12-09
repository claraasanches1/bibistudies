import React from 'react';

interface MagicButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'accent';
  className?: string;
  disabled?: boolean;
}

export const MagicButton: React.FC<MagicButtonProps> = ({ 
  onClick, 
  children, 
  variant = 'primary',
  className = '',
  disabled = false
}) => {
  const baseStyles = "relative px-6 py-3 rounded-full font-bold shadow-md transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-gradient-to-r from-royal-500 to-purple-600 text-white hover:shadow-royal-400/50 border-2 border-transparent",
    secondary: "bg-white text-royal-600 border-2 border-royal-200 hover:border-royal-400",
    accent: "bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900 border-2 border-yellow-200 hover:shadow-yellow-400/50"
  };

  return (
    <button 
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      {children}
    </button>
  );
};