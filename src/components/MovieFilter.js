// src/components/MovieFilter.js
import React, { useState, useEffect } from 'react';

const MovieFilter = ({ onFilterChange = () => {} }) => {
  const [selectedGenre, setSelectedGenre] = useState('');

  useEffect(() => {
    onFilterChange(selectedGenre);
  }, [selectedGenre, onFilterChange]);

  const handleGenreChange = (e) => {
    setSelectedGenre(e.target.value);
  };

  return (
    <div className="filter-container">
      <label htmlFor="genre">Filter by genre:</label>
      <select id="genre" value={selectedGenre} onChange={handleGenreChange}>
        <option value="">Tous</option>
        <option value="action">Action</option>
        <option value="comedy">Comedy</option>
        <option value="drama">Drama</option>
        <option value="thriller">Thriller</option>
        <option value="romance">Romance</option>
        <option value="sci-fi">Science-Fiction</option>
        <option value="fantasy">Fantasy</option>
      </select>
    </div>
  );
};

export default MovieFilter;
