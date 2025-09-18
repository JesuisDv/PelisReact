import { useState } from 'react'
import './App.css'
import MovieList from './assets/Components/MovieList'
import MovieForm from './assets/Components/MovieForm'

function App() {

  const [nombre, setNombre] = useState('');

  const [mostrar, setMostrar] = useState(false);

  const [peliculas, setPeliculas] = useState([
    {id:1, name: "EndGame", year: 2020},
  ])

  const addMovies = (newMovie)=>{
    setPeliculas([...peliculas, { ...newMovie, id: peliculas.length + 1 }]);
  }

  return (
    <>
      <input type="text" placeholder='Ingresa tu nombre' onChange={(e)=>setNombre(e.target.value)}/>
      <h1>Hola {nombre}</h1>
      
      <MovieForm onAdd={addMovies}/>
      <button onClick={()=>setMostrar(!mostrar)}> {mostrar ? "Ocultar" : "Mostrar"} </button>
      {mostrar && <MovieList movie={peliculas}/>}
    </>
  )
}

export default App
