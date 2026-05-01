import { useState } from "react";
import usePokemon from "./hooks/usePokemon";
import { useEffect } from "react";

function App() {
  const [page, setPage] = useState(1);
  const { pokemon, loading, error } = usePokemon(page);
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [favorites, setFavorites] = useState(() => {
  const stored = localStorage.getItem("favorites");
  return stored ? JSON.parse(stored) : [];
});
 const filteredPokemon = pokemon.filter((p) => {
  const matchesSearch = p.name
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesType =
    selectedType === "" ||
    p.types.some((t) => t.type.name === selectedType);

  return matchesSearch && matchesType;
});
const [selectedPokemon, setSelectedPokemon] = useState(null);
const [pokemonDetails, setPokemonDetails] = useState(null);


useEffect(() => {
  localStorage.setItem("favorites", JSON.stringify(favorites));
}, [favorites]);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((fav) => fav !== id)
        : [...prev, id]
    );
  };

 useEffect(() => {
  if (!selectedPokemon) return;

  const controller = new AbortController();

  fetch(`https://pokeapi.co/api/v2/pokemon/${selectedPokemon.name}`, {
    signal: controller.signal,
  })
    .then((res) => res.json())
    .then((data) => setPokemonDetails(data))
    .catch((err) => {
      if (err.name !== "AbortError") console.error(err);
    });

  return () => controller.abort();
}, [selectedPokemon]);

  return (
   <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-purple-100">
      <div className="max-w-6xl mx-auto px-4 py-6">
        
        <h1 className="text-3xl font-bold text-center mb-8">
          Pokedex Lite
        </h1>

        {/* Loading */}
        {loading && <p className="text-center">Loading...</p>}

        {/* Error */}
        {error && <p className="text-center text-red-500">{error}</p>}

        <div className="flex justify-center mb-6">
<div className="flex flex-col items-center mb-6 gap-3">
   <input
    type="text"
    placeholder="Search Pokémon..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="w-full max-w-md p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
  /> 
  <p className="text-gray-700">⭐ Favorites: {favorites.length}</p>
</div>

</div>
<div className="flex justify-center mb-6">
  <select
    value={selectedType}
    onChange={(e) => setSelectedType(e.target.value)}
    className="p-2 border rounded-lg"
  >
    <option value="">All Types</option>
    <option value="fire">Fire</option>
    <option value="water">Water</option>
    <option value="grass">Grass</option>
    <option value="electric">Electric</option>
    <option value="psychic">Psychic</option>
    <option value="ice">Ice</option>
    <option value="dragon">Dragon</option>
    <option value="dark">Dark</option>
    <option value="fairy">Fairy</option>
    <option value="normal">Normal</option>
  </select>
</div>

        {/* Grid */}
<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 justify-items-center">
  {filteredPokemon.map((p) => {
    const type = p.types?.[0]?.type?.name || "normal";

    const typeColors = {
      fire: "bg-red-200",
      water: "bg-blue-200",
      grass: "bg-green-200",
      electric: "bg-yellow-200",
      psychic: "bg-pink-200",
      ice: "bg-cyan-200",
      dragon: "bg-purple-200",
      dark: "bg-gray-400",
      fairy: "bg-pink-300",
      normal: "bg-gray-200",
    };

    return (
      <div
  key={p.id}
  onClick={() => setSelectedPokemon(p)}
  className={`relative w-40 rounded-xl p-4 text-center shadow-md hover:scale-105 transition cursor-pointer ${
    typeColors[type] || "bg-white"
  }`}
>
        {/* ⭐ Favorite Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(p.id);
          }}
         className="absolute top-2 right-2 text-xl bg-white rounded-full px-2 shadow"
        >
          {favorites.includes(p.id) ? "⭐" : "☆"}
        </button>

        <img
          src={p.sprites.front_default}
          alt={p.name}
          className="mx-auto w-24 h-24"
        />

        <p className="capitalize mt-2 font-semibold">
          {p.name}
        </p>
      </div>
    );
  })}
</div>
{/* ✅ No Results Message */}
{filteredPokemon.length === 0 && !loading && (
  <p className="text-center text-gray-500 mt-6">
    {search
      ? `No Pokémon found for "${search}"`
      : selectedType
      ? `No Pokémon found for type "${selectedType}"`
      : "No Pokémon found"}
  </p>
)}

        {/* Pagination */}
    <div className="flex justify-center items-center gap-6 mt-12">
  <button
    onClick={() => setPage((p) => Math.max(p - 1, 1))}
    className="px-5 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition disabled:bg-gray-300"
    disabled={page === 1}
  >
    ← Prev
  </button>

  <span className="text-lg font-semibold text-gray-700 bg-white px-4 py-2 rounded shadow">
    Page {page}
  </span>

  <button
    onClick={() => setPage((p) => p + 1)}
    className="px-5 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
  >
    Next →
  </button>
</div>
{selectedPokemon && pokemonDetails && (
  <div
    style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      backgroundColor: "rgba(0,0,0,0.7)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 9999,
    }}
   onClick={() => {
  setSelectedPokemon(null);
  setPokemonDetails(null);
}}
  >
    <div
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "10px",
        textAlign: "center",
        width: "300px",
      }}
      onClick={(e) => e.stopPropagation()}
    >
      <h2 className="capitalize">{pokemonDetails.name}</h2>

      <img src={pokemonDetails.sprites.front_default} />

      {/* Types */}
      <p><b>Types:</b></p>
      {pokemonDetails.types.map((t) => (
        <span key={t.type.name}>{t.type.name} </span>
      ))}

      {/* Stats */}
      <p><b>Stats:</b></p>
      {pokemonDetails.stats.map((s) => (
        <p key={s.stat.name}>
          {s.stat.name}: {s.base_stat}
        </p>
      ))}

      {/* Abilities */}
      <p><b>Abilities:</b></p>
      {pokemonDetails.abilities.map((a) => (
        <span key={a.ability.name}>{a.ability.name} </span>
      ))}

      <button
        onClick={() => setSelectedPokemon(null)}
        style={{ marginTop: "10px" }}
      >
        Close
      </button>
    </div>
  </div>
)}
      </div>      
    </div>  
  );
  

}

export default App;

