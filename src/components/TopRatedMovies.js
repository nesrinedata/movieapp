import React from 'react';
import MovieCard from './MovieCard';

const topRatedMovies = [
  {
    title: 'The Shawshank Redemption',
    image: 'https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg'
  },
  {
    title: 'The Godfather',
    image: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg'
  },
  {
    title: 'The Lord of the Rings: The Return of the King',
    image: 'https://image.tmdb.org/t/p/w500/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg'
  }
];

function TopRatedMovies() {
  return (
    <section className="movie-section">
      <h2>Top Rated Movies</h2>
      <div className="movie-list">
        {topRatedMovies.map((movie, index) => (
          <MovieCard key={index} movie={movie} />
        ))}
      </div>
    </section>
  );
}

export default TopRatedMovies;
