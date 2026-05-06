import React from "react";

function MovieDetail({ movie, onBack }) {
  return (
    <div className="movie-detail">
      <h2>{movie.Title}</h2>
      <img src={movie.Poster} alt={movie.Title} />
      <p><b>Año:</b> {movie.Year}</p>
      <p><b>Género:</b> {movie.Genre}</p>
      <p><b>Actores:</b> {movie.Actors}</p>
      <p><b>Sinopsis:</b> {movie.Plot}</p>

      <button onClick={onBack}>Volver</button>
    </div>
  );
}

export default MovieDetail;