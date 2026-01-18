// src/components/ShowCard.jsx

import React from 'react';

const ShowCard = ({ show, addToFavorites }) => {
  return (
    <div className="movie-card">
      <img
        src={show.image ? show.image.medium : 'https://via.placeholder.com/210x295?text=No+Image'}
        alt={show.name}
      />
      <h3>{show.name}</h3>
      <p>{show.premiered}</p>
      <button onClick={() => addToFavorites(show)}>Add to Favorites</button>
    </div>
  );
};

export default ShowCard;
