// src/components/Navbarr.js
import React from 'react';
import ReactStars from 'react-stars';

function Navbarr({ searchTerm, setSearchTerm, rating, setRating, onAdd }) {
  const ratingChanged = (newRating) => {
    setRating(newRating);
  };

  return (
    <nav className="navbar">
      <div className="logo">MyFlix</div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        {/* Bouton Add */}
        <button
          onClick={onAdd}
          style={{
            padding: '6px 12px',
            fontSize: '14px',
            cursor: 'pointer',
            borderRadius: '4px',
            border: '1px solid #dc3545', // rouge
            backgroundColor: '#dc3545',
            color: 'white',
            fontWeight: '600',
          }}
        >
          Add
        </button>

        {/* Étoiles de notation */}
        <ReactStars
          count={5}
          value={rating}
          onChange={ratingChanged}
          size={24}
          color2={'#ffd700'} // jaune pour étoiles sélectionnées
        />

        {/* Champ de recherche */}
        <div className="search-container" style={{ display: 'flex' }}>
          <input
            type="text"
            placeholder="Search movies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ padding: '6px', borderRadius: '4px 0 0 4px', border: '1px solid #dc3545' }}
          />
          <button
            style={{
              backgroundColor: '#dc3545',
              color: 'white',
              padding: '6px 12px',
              border: '1px solid #dc3545',
              borderRadius: '0 4px 4px 0',
              cursor: 'pointer',
            }}
          >
            Search
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbarr;
