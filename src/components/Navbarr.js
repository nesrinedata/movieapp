// src/components/Navbarr.js
import React from 'react';
import ReactStars from 'react-stars';
import AddMovie from './Addmovie';

function Navbarr({   movies, setmovies, settext, setRate}) {


  return (
    <nav className="navbar">
      <div className="logo">MyFlix</div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        {/* Bouton Add, étoiles, et recherche côte à côte */}
        <AddMovie movies={movies} setmovies={setmovies} />

        <ReactStars
          count={5}
          
          onChange={(newRating) => setRate(newRating)}
          size={24}
          color2={'#ffd700'}
        />

        <div className="search-container">
          <input
            type="text"
            placeholder="Search movies..."
            onChange={(e) => settext(e.target.value)}
 
          />
          <button>Search</button>
        </div>
      </div>
    </nav>
  );
}

export default Navbarr;
