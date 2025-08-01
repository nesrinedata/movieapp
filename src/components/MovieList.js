import React from 'react';
import MovieCard from './MovieCard';

function MovieList({ movies, setmovies, text, rate }) {
  if (!movies) return null; // Protection au cas où movies serait undefined

  return (
    <div className="movie-list">
      <h2>Movie List</h2> 
      {movies.filter((el)=>el.title.toLowerCase().includes(text.toLowerCase()) && el.rating>=rate).map((movie) => (
        <MovieCard  movie={movie} />
      )).reverse()}
    </div>
  );
}

export default MovieList;
