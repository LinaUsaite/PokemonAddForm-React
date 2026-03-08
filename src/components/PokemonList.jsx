import PokemonCard from "./PokemonCard";

export default function PokemonList({ pokemons, onDelete }) {
  return (
    <div className="grid grid-cols-3 gap-6">
      {pokemons.map((pokemon) => (
       <PokemonCard
        key={pokemon.id} 
        pokemon={pokemon}
        onDelete={onDelete}
        />
        
      ))}
    </div>
  );
}