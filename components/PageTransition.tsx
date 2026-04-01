import React from 'react';
import { useLocation } from 'react-router-dom';

interface PageTransitionProps {
  children: React.ReactNode;
}

const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
  const location = useLocation();
  
  return (
    <div
      key={location.pathname}
      className="animate-in fade-in slide-in-from-right-4 duration-500"
    >
      {children}
    </div>
  );
};

export default PageTransition;
