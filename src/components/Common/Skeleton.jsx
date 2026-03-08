import React from 'react';

const Skeleton = ({ className, variant = 'rect' }) => {
  const baseClass = "bg-slate-200 dark:bg-slate-800 animate-pulse";
  
  const variants = {
    rect: "rounded-lg",
    circle: "rounded-full",
    text: "rounded h-4 w-full",
  };

  return (
    <div 
      className={`${baseClass} ${variants[variant]} ${className}`}
      style={{
        backgroundImage: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)',
        backgroundSize: '200% 100%',
        animation: 'shimmer 1.5s infinite linear'
      }}
    />
  );
};

export default Skeleton;
