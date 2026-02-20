import React, { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './Button';

const BackIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
    </svg>
);

interface BackButtonProps {
  to?: string;
  children?: ReactNode;
  className?: string;
}

export const BackButton: React.FC<BackButtonProps> = ({ to, children, className }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (to) {
      navigate(to);
    } else {
      navigate(-1);
    }
  };

  return (
    <Button
      variant="secondary"
      size="sm"
      onClick={handleClick}
      className={className}
    >
      <BackIcon />
      {children || 'Back'}
    </Button>
  );
};
