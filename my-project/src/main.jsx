import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'
import './style.css'

const movies = [
  { id: 1, title: 'Inception', year: 2010, rating: 8.8, category: 'Sci-Fi', favorite: false },
  { id: 2, title: 'The Dark Knight', year: 2008, rating: 9.0, category: 'Action', favorite: false },
  { id: 3, title: 'Avatar', year: 2009, rating: 7.9, category: 'Adventure', favorite: false },
  { id: 4, title: 'Interstellar', year: 2014, rating: 8.7, category: 'Sci-Fi', favorite: false },
  { id: 5, title: 'Parasite', year: 2019, rating: 8.5, category: 'Thriller', favorite: false },
  { id: 6, title: 'The Godfather', year: 1972, rating: 9.2, category: 'Drama', favorite: false },
  { id: 7, title: 'Spirited Away', year: 2001, rating: 8.6, category: 'Animation', favorite: false },
  { id: 8, title: 'The Lion King', year: 1994, rating: 8.5, category: 'Family', favorite: false },
  { id: 9, title: 'Oppenheimer', year: 2023, rating: 8.4, category: 'Biography', favorite: false },
  { id: 10, title: 'Dune', year: 2021, rating: 8.0, category: 'Sci-Fi', favorite: false },
]

function MovieCard({ movie, onToggleFavorite }) {
  const status = movie.rating >= 9 ? 'Popular Movie' : 'Good Movie'

  return (
    <article className="movie-card">
      <div className="movie-card__header">
        <h2>{movie.title}</h2>
        <button className="favorite-btn" onClick={() => onToggleFavorite(movie.id)}>
          {movie.favorite ? 'Favorite' : 'Add Favorite'}
        </button>
      </div>

      <div className="movie-info">
        <p><span>Year:</span> {movie.year}</p>
        <p><span>Rating:</span> {movie.rating}</p>
        <p><span>Category:</span> {movie.category}</p>
        <p className="status"><span>Status:</span> {status}</p>
      </div>
    </article>
  )
}

function App() {
  const [movieList, setMovieList] = useState(movies)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredMovies = movieList.filter((movie) =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const toggleFavorite = (movieId) => {
    setMovieList((currentMovies) =>
      currentMovies.map((movie) =>
        movie.id === movieId ? { ...movie, favorite: !movie.favorite } : movie
      )
    )
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <h1>Movie Explorer</h1>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search movie title"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>
      </header>

      <main className="movie-grid">
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} onToggleFavorite={toggleFavorite} />
          ))
        ) : (
          <div className="empty-state">No Movie Found</div>
        )}
      </main>
    </div>
  )
}

ReactDOM.createRoot(document.querySelector('#app')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
