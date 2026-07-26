import axios from '@/axios';

export const getPokemons = ({limit, offset}) => axios.get(`/pokemon?limit=${limit}&offset=${offset}`);

export const getPokemonByName = (name) => axios.get(`/pokemon/${name}`);