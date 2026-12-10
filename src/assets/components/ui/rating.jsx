import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Rating = ({ rating }) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const stars = Array.from({ length: 5 }, (_, index) => {
    if (index < fullStars) {
      return { icon: "star", filled: true };
    }
    if (index === fullStars && hasHalfStar) {
      return { icon: "star-half-alt", filled: true };
    }
    return { icon: "star", filled: false };
  });

  return (
    <div
      className="book__ratings"
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {stars.map((star, index) => (
        <FontAwesomeIcon
          icon={star.icon}
          key={index}
          style={{ opacity: star.filled ? 1 : 0.25 }}
          aria-hidden="true"
        />
      ))}
    </div>
  );
};

export default Rating;
