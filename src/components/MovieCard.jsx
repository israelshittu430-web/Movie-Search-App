import "../css/MovieCard.css";

// function MovieCard() {
//     const movie = {
//         title: "Matrix",
//         year: "1999",
//         rating: "8.7",
//         poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfSjSWOCaw5dnDL2GT1zFd9RMCgUGw5Q2Cfg&s",
//     };


// return (
//     <div className="movie-card">
//         <img src={movie.poster} alt={movie.title} />
//         <div className="movie-info">
//             <h3>{movie.title}</h3>
//             <p>{movie.year} ⭐️ {movie.rating}</p>
//             <button> ❤️Add your Favorite</button>
//         </div>
//     </div>
// );
// }

// export default MovieCard;
function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <img 
        src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`} 
        alt={movie.title} 
      />
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.release_date?.split('-')[0]} • ⭐ {movie.vote_average}</p>
        <button>❤️ Add to Favorites</button>
      </div>
    </div>
  );
}


export default MovieCard;