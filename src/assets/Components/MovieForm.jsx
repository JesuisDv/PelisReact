import { useState } from 'react'

function MovieForm({ onAdd }) {

    const [nombre, setNombre] = useState('')
    const [año, setAño] = useState('')

    const handleSubmit= (e)=>{
        e.preventDefault()

        if(!nombre || !año) return;

        onAdd({name: nombre, year: año});

        setNombre('')
        setAño('')
    }
  return (
    <div>
      <form action="submit" onSubmit={handleSubmit}>
        <input type="text" placeholder='Titulo Pelicula' value={nombre} onChange={(e)=>setNombre(e.target.value)}/>
        <input type="text" placeholder='Año Pelicula' value={año} onChange={(e)=>setAño(e.target.value)}/>
        <button type='submit'>Enviar</button>
      </form>
    </div>
  )
}

export default MovieForm
