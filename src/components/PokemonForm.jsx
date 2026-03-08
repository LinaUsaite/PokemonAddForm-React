import { useState } from "react";

export default function PokemonForm({onAddPokemon}){
const [name, setName] = useState("");
const [hp, setHp] = useState("");
const [frontImg, setFrontImg] = useState("");
const [backImg, setBackImg] = useState("");

function handleSubmit(e) {
    e.preventDefault();

    const newPokemon = {
        name,
        hp,
        frontImg,
        backImg,
    };

    onAddPokemon(newPokemon);
    setName("");
    setHp("");
    setFrontImg("");
    setBackImg("");
}
return(
    <form onSubmit={handleSubmit} className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Add a Pokemon!</h2>

        <div className="grid grid-cols-4 gap-4 mb-4">
            <input 
            type="text" 
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border rounded p-2"
            />
            <input 
            type="number" 
            placeholder="hp"
            value={hp}
            onChange={(e) => setHp(e.target.value)}
            className="border rounded p-2"
            />
            <input 
            type="text" 
            placeholder="Front Image Url"
            value={frontImg}
            onChange={(e) => setFrontImg(e.target.value)}
            className="border rounded p-2"
            />
            <input 
            type="text" 
            placeholder="Back Image Url"
            value={backImg}
            onChange={(e) => setBackImg(e.target.value)}
            className="border rounded p-2"
            />

        </div>
        <button type="submit" className="border rounded px-4 py-2"
        >Submit</button>

    </form>
)
}