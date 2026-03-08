import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const getPokemons = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const deletePokemon = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
};

export const createPokemon = async (newPokemon) => {
    const response = await axios.post(API_URL, newPokemon);
    return response.data;
}