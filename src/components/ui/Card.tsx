import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  borderColor?: 'primary' | 'secondary' | 'gray';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hover = true,
  borderColor = 'gray',
  padding = 'md'
}) => {
  const borderColors = {
    primary: 'border-primary/20',
    secondary: 'border-secondary-accent/20',
    gray: 'border-gray-200'
  };
  
  const paddingStyles = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8'
  };
  
  const hoverStyle = hover ? 'hover:shadow-xl transition-shadow duration-300' : '';
  
  return (
    <div
      className={`bg-white rounded-xl shadow-lg border ${borderColors[borderColor]} ${paddingStyles[padding]} ${hoverStyle} ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;