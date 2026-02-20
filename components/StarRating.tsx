
import React from 'react';

interface StarRatingProps {
  rating: number;
  maxRating?: number;
  size?: number;
}

const Star: React.FC<{ fill: string, size: number }> = ({ fill, size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-400">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);


export const StarRating: React.FC<StarRatingProps> = ({ rating, maxRating = 5, size = 20 }) => {
  const stars = [];
  for (let i = 1; i <= maxRating; i++) {
    let fill = "none";
    if (i <= rating) {
      fill = "currentColor";
    }
    stars.push(<Star key={i} fill={fill} size={size} />);
  }
  return <div className="flex items-center">{stars}</div>;
};
