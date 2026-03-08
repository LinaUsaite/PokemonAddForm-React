import { useEffect, useState } from "react";
import {
  getPokemons,
  deletePokemon,
  createPokemon,
} from "../services/pokemonApi";
import PokemonList from "./PokemonList";
import SearchBar from "./SearchBar";
import PokemonForm from "./PokemonForm";

export default function PokemonPage() {
  const [pokemons, setPokemons] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    async function loadPokemons() {
      const data = await getPokemons();
      setPokemons(data);
    }

    loadPokemons();
  }, []);

  //ištrinam is serverio
  async function handleDelete(id) {
    await deletePokemon(id);
    //ištrinam is React state
    setPokemons((prev) => prev.filter((pokemon) => pokemon.id !== id));
  }

  async function handleAddPokemon(newPokemon) {
    const createdPokemon = await createPokemon(newPokemon);
    setPokemons((prev) => [...prev, createdPokemon]);
  }

  const filteredPokemons = pokemons.filter((pokemon) =>
  pokemon.name.toLowerCase().includes(query.toLowerCase()) ||
  (pokemon.email && pokemon.email.toLowerCase().includes(query.toLowerCase())) ||
  String(pokemon.hp || "").includes(query)
);

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Pokemon Searcher</h1>
      <PokemonForm onAddPokemon={handleAddPokemon} />
      <SearchBar query={query} onSearch={setQuery} />
      <PokemonList pokemons={filteredPokemons} onDelete={handleDelete} />
    </div>
  );
}
