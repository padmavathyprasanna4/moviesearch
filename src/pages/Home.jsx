import React, { useState } from 'react';
import axios from 'axios';
import SearchBar from '../components/SearchBar';
import MovieList from '../components/MovieList';

const Home = () => {
  const [shows, setShows] = useState([]);
  const [favorites, setFavorites] = useState([]);

  const searchShows = async (query) => {
    try {
      const response = await axios.get('https://api.tvmaze.com/shows');
      const filteredShows = response.data.filter((show) =>
        show.name.toLowerCase().includes(query.toLowerCase())
      );
      setShows(filteredShows);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const addToFavorites = (show) => {
    setFavorites((prevFavorites) => [...prevFavorites, show]);
  };

  return (
    <div>
      <SearchBar searchShows={searchShows} />
      <h2>TV Shows</h2>
      <MovieList shows={shows} addToFavorites={addToFavorites} />
      <h2>Favorites</h2>
      <MovieList shows={favorites} addToFavorites={() => {}} />
    </div>
  );
};

export default Home;
