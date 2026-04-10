import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost' | 'secondary' | 'accent';
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ variant = 'primary', className = '', children, ...props }) => {
  const baseStyle = "px-8 py-3 rounded-full font-medium transition-all duration-300 transform active:scale-95 text-sm md:text-base flex items-center justify-center gap-2";
  
  const variants = {
    // Primary is now the "Charismatic" Green
    primary: "bg-daylight-green text-daylight-blue hover:bg-white hover:shadow-[0_0_20px_rgba(153,217,140,0.6)] shadow-md border border-transparent hover:border-daylight-green",
    // Secondary is the "Futuristic" Deep Blue
    secondary: "bg-daylight-blue text-white hover:bg-daylight-blue/90 shadow-lg hover:shadow-blue-900/50",
    // Outline matches the deep blue
    outline: "bg-transparent border border-daylight-blue text-daylight-blue hover:bg-daylight-blue hover:text-white",
    ghost: "bg-transparent text-daylight-blue hover:text-daylight-green hover:bg-daylight-blue/5",
    accent: "bg-white text-daylight-blue hover:bg-gray-50 shadow-sm"
  };

  return (
    <button 
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;