const BASE_URL = "https://pokeapi.co/api/v2";

export async function fetchPokemonList(limit = 20, offset = 0) {
  const res = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
  if (!res.ok) throw new Error("Failed to fetch list");
  return res.json();
}

export async function fetchPokemonDetails(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch details");
  return res.json();
}

