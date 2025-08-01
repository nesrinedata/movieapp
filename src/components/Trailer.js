import { useParams } from 'react-router-dom';
import ReactStars from 'react-stars';

function Trailer({ movies }) {
  const { title } = useParams();

  // Gestion des erreurs si le film n'est pas trouvé
  const movie = movies.find((el) => el.title === title);

  if (!movie) {
    return (
      <div className="trailer-container">
        <h2>Film introuvable</h2>
        <p>Aucun film correspondant au titre : <strong>{title}</strong></p>
      </div>
    );
  }

  return (
    <div className="trailer-container">
      <h1 className="trailer-title">{movie.title}</h1>
      <img className="trailer-image" src={movie.image} alt={movie.title} />
      <div className="trailer-video-wrapper">
        <iframe
          width="100%"
          height="480"
          src={movie.trailer.replace('watch?v=', 'embed/')}
          title={movie.title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
      <div className="trailer-rating">
        <ReactStars
          count={5}
          value={movie.rating}
          size={30}
          color2={'#ffd700'}
        />
      </div>
    </div>
  );
}

export default Trailer;
