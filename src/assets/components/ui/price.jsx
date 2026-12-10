import React from "react";

const Price = ({ salePrice, originalPrice }) => {
  const currentPrice = salePrice ?? originalPrice;

  return (
    <div className="book__price">
      <span>${currentPrice.toFixed(2)}</span>
    </div>
  );
};

export default Price;
