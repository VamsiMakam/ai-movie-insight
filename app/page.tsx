
"use client";
import { useState } from "react";

export default function Home() {
  const [movieId, setMovieId] = useState("");
  const [movie, setMovie] = useState<any>(null);
  const [sentiment, setSentiment] = useState("");

  const analyzeSentiment = (rating:number) => {
    if(rating >= 7) return "Positive 👍";
    if(rating >= 5) return "Mixed 😐";
    return "Negative 👎";
  }

  const getMovie = async () => {
    const res = await fetch(
      `https://www.omdbapi.com/?i=${movieId}&apikey=8d850c58`
    );

    const data = await res.json();
    setMovie(data);

    const rating = parseFloat(data.imdbRating);
    setSentiment(analyzeSentiment(rating));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "80px" }}>
      <h1>AI Movie Insight Builder</h1>

      <input
        placeholder="Enter IMDb ID (tt0133093)"
        value={movieId}
        onChange={(e) => setMovieId(e.target.value)}
        style={{ padding: "10px", marginRight: "10px" }}
      />

      <button onClick={getMovie} style={{ padding: "10px" }}>
        Analyze
      </button>

      {movie && (
        <div style={{ marginTop: "30px" }}>
          <img src={movie.Poster} width="200" />

          <h2>{movie.Title}</h2>

          <p>Year: {movie.Year}</p>
          <p>Rating: {movie.imdbRating}</p>
          <p>Cast: {movie.Actors}</p>

          <p style={{maxWidth:"600px", margin:"auto"}}>
            {movie.Plot}
          </p>

          <h3 style={{marginTop:"20px"}}>
            Audience Sentiment: {sentiment}
          </h3>
        </div>
      )}
    </div>
  );
}