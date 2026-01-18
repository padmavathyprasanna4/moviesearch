// src/components/MovieList.jsx

import React from 'react';
import ShowCard from './ShowCard'; // Import the correct ShowCard component

const MovieList = ({ shows, addToFavorites }) => {
  return (
    <div className="movie-list">
      {shows.map((show) => (
        <ShowCard key={show.id} show={show} addToFavorites={addToFavorites} />
      ))}
    </div>
  );
};

export default MovieList;
