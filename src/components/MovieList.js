import React from 'react';
import MovieCard from './MovieCard';

function MovieList({ movies }) {
  if (!movies) return null; // Protection au cas où movies serait undefined

  return (
    <div className="movie-list">
      <h2>Movie List</h2> 
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

export default MovieList;
