import React, { useState } from 'react';

const SearchBar = ({ searchShows }) => {
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    if (query) {
      searchShows(query);
    }
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search for a TV show..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
    </div>
  );
};

export default SearchBar;
