import React, { useState } from 'react';
import ReactStars from 'react-stars';

const AddMovie = ({ onAdd, onCancel }) => {
  const [newMovie, setNewMovie] = useState({
    title: '',
    image: '',
    rating: 0,
    genre: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewMovie(prev => ({ ...prev, [name]: value }));
  };

  const ratingChanged = (newRating) => {
    setNewMovie(prev => ({ ...prev, rating: newRating }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newMovie.title && newMovie.image && newMovie.genre) {
      onAdd(newMovie);
      setNewMovie({ title: '', image: '', rating: 0, genre: '' });
    } else {
      alert('Veuillez remplir tous les champs.');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: '10px', backgroundColor: '#f8d7da', padding: '10px', borderRadius: '5px' }}>
      <div>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={newMovie.title}
          onChange={handleInputChange}
          required
          style={{ marginRight: '10px', padding: '5px' }}
        />
        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={newMovie.image}
          onChange={handleInputChange}
          required
          style={{ marginRight: '10px', padding: '5px' }}
        />
        <input
          type="text"
          name="genre"
          placeholder="Genre"
          value={newMovie.genre}
          onChange={handleInputChange}
          required
          style={{ marginRight: '10px', padding: '5px' }}
        />
      </div>

      <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <label>Rating: </label>
        <ReactStars
          count={5}
          value={newMovie.rating}
          onChange={ratingChanged}
          size={20}
          color2={'#ffd700'}
        />
        <button type="submit" style={{ padding: '6px 12px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Add Movie
        </button>
        <button type="button" onClick={onCancel} style={{ padding: '6px 12px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Cancel
        </button>
      </div>
    </form>
  );
};

export default AddMovie;
