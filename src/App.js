import React, { useState } from "react";
import axios from "axios";
import "./App.css";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";
import MovieDetail from "./components/MovieDetail";

const API_KEY = "e37a320";

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const searchMovies = async (title) => {
    const response = await axios.get(
      `https://www.omdbapi.com/?apikey=${API_KEY}&s=${title}`
    );
    setMovies(response.data.Search || []);
  };

  const getMovieDetail = async (id) => {
    const response = await axios.get(
      `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`
    );
    setSelectedMovie(response.data);
  };

  return (
    <div className="container">
      <h1>Buscador de Películas</h1>
      <SearchBar onSearch={searchMovies} />
      
      {selectedMovie ? (
        <MovieDetail 
  movie={selectedMovie} 
  onBack={() => setSelectedMovie(null)} 
/>
      ) : (
        <MovieList movies={movies} onSelect={getMovieDetail} />
      )}
    </div>
  );
}

export default App;