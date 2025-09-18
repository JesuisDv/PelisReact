import MovieCard from './MovieCard'


function MovieList({movie}) {

  return (
    <div>
      <h3>Lista de Peliculas</h3>
        {movie.map((movie)=>( 
          <MovieCard key={movie.id} name={movie.name} year={movie.year}/>))}
    </div>
  )
}

export default MovieList
