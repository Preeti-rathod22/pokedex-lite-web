import { useEffect, useState } from "react";
import { fetchPokemonList, fetchPokemonDetails } from "../services/api";

export default function usePokemon(page) {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const limit = 20;
  const offset = (page - 1) * limit;

  useEffect(() => {
    const loadPokemon = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await fetchPokemonList(limit, offset);

        const details = await Promise.all(
          data.results.map((p) => fetchPokemonDetails(p.url))
        );

        setPokemon(details);
      } catch (err) {
        setError("Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    loadPokemon();
  }, [page]);

  return { pokemon, loading, error };
}