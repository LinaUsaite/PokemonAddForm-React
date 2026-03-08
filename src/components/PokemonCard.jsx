export default function PokemonCard({ pokemon, onDelete }) {
  return (
    <div className="group perspective">
      
      <div className="relative h-60 w-40 transition-transform duration-500 transform-style preserve-3d group-hover:rotate-y-180">

        {/* FRONT */}
        <div className="absolute inset-0 border rounded p-4 text-center shadow backface-hidden bg-white">
            
          <img src={pokemon.frontImg || pokemon.img} alt={pokemon.name} className="mx-auto" />
          <p className="mt-2 font-semibold">{pokemon.name}</p>
          <p> {pokemon.hp ? `${pokemon.hp} ❤️‍🔥 hp` : "♡"}</p>
        </div>

        {/* BACK */}
        <div className="absolute inset-0 border rounded p-4 text-center shadow backface-hidden rotate-y-180 bg-gray-100 flex flex-col justify-center">
            <img src={pokemon.backImg || pokemon.img} alt={pokemon.name} className="mx-auto" />
          <p className="font-semibold">{pokemon.name}</p>

          <button
            onClick={() => onDelete(pokemon.id)}
            className="mt-2 border px-3 py-1 rounded bg-teal-400"
          >
            Delete
          </button>
        </div>

      </div>

    </div>
  );
}