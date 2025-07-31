import React from 'react';
import ReactStars from 'react-stars';

function MovieCard({ movie }) {
  const ratingChanged = (newRating) => {
    console.log(`Rating for ${movie.title}:`, newRating);
    // Tu peux ajouter ici une logique pour sauvegarder la note si besoin
  };

  return (
    <div className="movie-card">
      <img src={movie.image} alt={movie.title} />
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.description}</p>
        <ReactStars
          count={5}
          onChange={ratingChanged}
          size={24}
          color2={'#ffd700'}
        />
      </div>
    </div>
  );
}

export default MovieCard;

