import React from 'react';

function FruitCard({ name, image }) {
  return (
    <div className="fruit-card">
      <div className="card-image-wrapper">
        <img src={image} alt={name} />
      </div>
      <div className="card-info">
        <h3>{name}</h3>
      </div>
    </div>
  );
}

export default FruitCard;