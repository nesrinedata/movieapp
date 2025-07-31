// src/App.js
import React, { useState } from 'react';
import Navbar from './components/Navbarr';
import TopRatedMovies from './components/TopRatedMovies';
import MovieList from './components/MovieList';
import HeroVideo from './components/HeroVideo';
import MovieFilter from './components/MovieFilter';
import AddMovie from './components/Addmovie'; 

import './App.css';


function App() {
  const [filterGenre, setFilterGenre] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false); // 👈 nouveau


  const [rating, setRating] = useState(0);

  const handleFilterChange = (genre) => {
    setFilterGenre(genre);
  };
 const [movies, setMovies] = useState([
  {
    id: 1,
    title: 'Inception',
    image: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg',
    trailer: 'https://www.youtube.com/watch?v=YoHD9XEInc0',
    rating: 1,
    genre: 'action'
  },
  {
    id: 2,
    title: 'The Dark Knight',
    image: 'https://image.tmdb.org/t/p/w500/1hRoyzDtpgMU7Dz4JF22RANzQO7.jpg',
    trailer: 'https://www.youtube.com/watch?v=EXeTwQWrcwY',
    rating: 5,
    genre: 'action'
  },
  {
    id: 3,
    title: 'Avatar',
    image: 'https://image.tmdb.org/t/p/w500/6EiRUJpuoeQPghrs3YNktfnqOVh.jpg',
    trailer: 'https://www.youtube.com/watch?v=5PSNL1qE6VY',
    rating: 4,
    genre: 'sci-fi'
  },
  {
    id: 4,
    title: 'Interstellar',
    image: 'https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg',
    trailer: 'https://www.youtube.com/watch?v=zSWdZVtXT7E',
    rating: 5,
    genre: 'sci-fi'
  },
  {
    id: 5,
    title: 'Avengers: Endgame',
    image: 'https://image.tmdb.org/t/p/w500/ulzhLuWrPK07P1YkdWQLZnQh1JL.jpg',
    trailer: 'https://www.youtube.com/watch?v=TcMBFSGVi1c',
    rating: 4,
    genre: 'action'
  },
  {
    id: 6,
    title: 'Titanic',
    image: 'https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg',
    trailer: 'https://www.youtube.com/watch?v=2e-eXJ6HgkQ',
    rating: 4,
    genre: 'romance'
  },
  {
    id: 7,
    title: 'Gladiator',
    image: 'https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg',
    trailer: 'https://www.youtube.com/watch?v=owK1qxDselE',
    rating: 4,
    genre: 'action'
  },
  {
    id: 8,
    title: 'The Matrix',
    image: 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
    trailer: 'https://www.youtube.com/watch?v=vKQi3bBA1y8',
    rating: 5,
    genre: 'sci-fi'
  },
  {
    id: 9,
    title: 'Fight Club',
    image: 'https://image.tmdb.org/t/p/w500/bptfVGEQuv6vDTIMVCHjJ9Dz8PX.jpg',
    trailer: 'https://www.youtube.com/watch?v=SUXWAEX2jlg',
    rating: 5,
    genre: 'drama'
  },
  {
    id: 10,
    title: 'Joker',
    image: 'https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg',
    trailer: 'https://www.youtube.com/watch?v=zAGVQLHvwOY',
    rating: 4,
    genre: 'drama'
  },
  {
    id: 11,
    title: 'Iron Man',
    image: 'https://image.tmdb.org/t/p/w500/78lPtwv72eTNqFW9COBYI0dWDJa.jpg',
    trailer: 'https://www.youtube.com/watch?v=8hYlB38asDY',
    rating: 4,
    genre: 'action'
  },
  {
    id: 12,
    title: 'Black Panther',
    image: 'https://image.tmdb.org/t/p/w500/uxzzxijgPIY7slzFvMotPv8wjKA.jpg',
    trailer: 'https://www.youtube.com/watch?v=xjDjIWPwcPU',
    rating: 3,
    genre: 'action'
  },
  {
    id: 13,
    title: 'Doctor Strange',
    image: 'https://image.tmdb.org/t/p/w500/uGBVj3bEbCoZbDjjl9wTxcygko1.jpg',
    trailer: 'https://www.youtube.com/watch?v=Lt-U_t2pUHI',
    rating: 3,
    genre: 'action'
  },
  {
    id: 14,
    title: 'The Avengers',
    image: 'https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg',
    trailer: 'https://www.youtube.com/watch?v=eOrNdBpGMv8',
    rating: 4,
    genre: 'action'
  },
  {
    id: 15,
    title: 'Dune (2021)',
    image: 'https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg',
    trailer: 'https://www.youtube.com/watch?v=8g18jFHCLXk',
    rating: 4,
    genre: 'sci-fi'
  },
  {
    id: 16,
    title: 'The Batman (2022)',
    image: 'https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg',
    trailer: 'https://www.youtube.com/watch?v=mqqft2x_Aa4',
    rating: 3,
    genre: 'action'
  },
  {
    id: 17,
    title: 'Deadpool',
    image: 'https://fr.web.img4.acsta.net/pictures/16/01/19/16/49/249124.jpg',
    trailer: 'https://www.youtube.com/watch?v=ONHBaC-pfsk',
    rating: 4,
    genre: 'action'
  },
  {
    id: 18,
    title: 'Spider-Man: No Way Home',
    image: 'https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg',
    trailer: 'https://www.youtube.com/watch?v=JfVOs4VSpmA',
    rating: 4,
    genre: 'action'
  },
  {
    id: 19,
    title: 'The Lord of the Rings: The Return of the King',
    image: 'https://image.tmdb.org/t/p/w500/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg',
    trailer: 'https://www.youtube.com/watch?v=r5X-hFf6Bwo',
    rating: 5,
    genre: 'fantasy'
  },
  {
    id: 20,
    title: 'The Wolf of Wall Street',
    image: 'https://image.tmdb.org/t/p/w500/pWHf4khOloNVfCxscsXFj3jj6gP.jpg',
    trailer: 'https://www.youtube.com/watch?v=iszwuX1AK6A',
    rating: 4,
    genre: 'drama'
  },
  {
    id: 21,
    title: 'The Hangover',
    image: 'https://ntvb.tmsimg.com/assets/p192248_v_h10_am.jpg?w=960&h=540',
    trailer: 'https://www.youtube.com/watch?v=RxvK6LKiXOY',
    rating: 3,
    genre: 'comedy'
  },
  {
    id: 22,
    title: 'Get Out',
    image: 'https://m.media-amazon.com/images/I/91yhYRckRvL._UF1000,1000_QL80_.jpg',
    trailer: 'https://www.youtube.com/watch?v=DzfpyUB60YY',
    rating: 4,
    genre: 'thriller'
  },
  {
    id: 23,
    title: 'La La Land',
    image:'https://m.media-amazon.com/images/M/MV5BMzUzNDM2NzM2MV5BMl5BanBnXkFtZTgwNTM3NTg4OTE@._V1_FMjpg_UX1000_.jpg',
    rating: 4,
    genre: 'romance'
  },
  {
    id: 24,
    title: 'Guardians of the Galaxy',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7JG9saTiArWrUdvJcEF0TyveRpHlvStFc3Q&s',
    trailer: 'https://www.youtube.com/watch?v=d96cjJhvlMA',
    rating: 4,
    genre: 'sci-fi'
  }
]);




 const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
    movie.rating >= rating &&
    (filterGenre === '' || movie.genre === filterGenre)
  );

  // ✅ Ajouter un film
  const handleAddMovie = (newMovie) => {
    const newId = movies.length > 0 ? Math.max(...movies.map(m => m.id)) + 1 : 1;
    setMovies([...movies, { ...newMovie, id: newId }]);
  };

  return (
    <div className="App">
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        rating={rating}
        setRating={setRating}
        onAddClick={() => setShowAddForm(!showAddForm)} // 👈 nouveau
      />

      {/* ✅ Affichage conditionnel du formulaire */}
      {showAddForm && (
        <AddMovie
          onAdd={(movie) => {
            handleAddMovie(movie);
            setShowAddForm(false);
          }}
          onCancel={() => setShowAddForm(false)}
        />
      )}

      <HeroVideo />
      <MovieFilter onFilterChange={handleFilterChange} />

      {rating === 5 ? (
        <TopRatedMovies />
      ) : (
        <MovieList filterGenre={filterGenre} movies={filteredMovies} />
      )}
    </div>
  );
}

export default App;