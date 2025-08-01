import React from 'react';
import { Link } from 'react-router-dom';
import ReactStars from 'react-stars';

function MovieCard({ movie }) {
 

  return (
    <Link to={`/trailer/${movie.title}`}style={{ textDecoration: 'none', color: 'black' }}>
    <div className="movie-card">
      <img src={movie.image} alt={movie.title} />
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.description}</p>
        <ReactStars
          count={5}
          value={movie.rating}
          size={24}
          color2={'#ffd700'}
        />
      </div>
    </div>
    </Link>
  );
}

export default MovieCard;

