import { useEffect, useState } from 'react'
import './App.css'

const apiUrl = import.meta.env.VITE_POKEAPI_URL

async function consultar(url, signal) {
  const respuesta = await fetch(url, { signal })

  if (!respuesta.ok) {
    throw new Error('No se pudo consultar PokeAPI.')
  }

  return respuesta.json()
}

async function cargarPokemon(signal) {
  const lista = await consultar(`${apiUrl}/pokemon?limit=10`, signal)

  return Promise.all(
    lista.results.map(async ({ name }) => {
      const datos = await consultar(`${apiUrl}/pokemon/${name}`, signal)
      const especie = await consultar(datos.species.url, signal)
      const textos = especie.flavor_text_entries
      const descripcion =
        textos.find((texto) => texto.language.name === 'es') ??
        textos.find((texto) => texto.language.name === 'en')

      return {
        id: datos.id,
        nombre: datos.name,
        imagen:
          datos.sprites.other?.['official-artwork']?.front_default ??
          datos.sprites.front_default,
        descripcion: descripcion.flavor_text.replace(/\s+/g, ' ').trim(),
      }
    }),
  )
}

export default function App() {
  const [pokemon, setPokemon] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    const controlador = new AbortController()

    cargarPokemon(controlador.signal)
      .then(setPokemon)
      .catch(() => {
        if (!controlador.signal.aborted) {
          setError('No se pudieron cargar las tarjetas. Recarga la página para volver a intentar.')
        }
      })

    return () => controlador.abort()
  }, [])

  return (
    <main className="catalogo">
      <h1>Pokémon</h1>

      {error && <p role="alert">{error}</p>}
      {!error && pokemon.length === 0 && <p role="status">Cargando Pokémon…</p>}

      <div className="tarjetas">
        {pokemon.map(({ id, nombre, imagen, descripcion }) => (
          <article className="tarjeta" key={id}>
            <img src={imagen} alt={nombre} width="140" height="140" />
            <h2>{nombre}</h2>
            <p>{descripcion}</p>
          </article>
        ))}
      </div>
    </main>
  )
}