import React, { useState, useEffect } from 'react';

const PokemonSearch = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [query, setQuery] = useState('');
  const [pokemonData, setPokemonData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');


  useEffect(() => {
    if (!query) return;

    const fetchPokemon = async () => {
      setLoading(true);
      setError('');
      setPokemonData(null);

      try {
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const response = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${query.toLowerCase().trim()}`
        );

        if (!response.ok) {
          throw new Error('GitHub Not Found');
        }

        const data = await response.json();
        setPokemonData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPokemon();
  }, [query]);

  const handleSearch = () => {
    if (!searchTerm.trim()) return;
    setQuery(searchTerm);
  };

  return (
    <div style={{ fontFamily: 'serif', padding: '10px' }}>
      <h2>Pokémon Search</h2>
      <input
        type="text"
        placeholder="Enter Pokémon name (e.g., pikachu)..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}

      {pokemonData && (
        <div style={{ marginTop: '1rem' }}>
          <h3 style={{ textTransform: 'capitalize' }}>{pokemonData.name}</h3>
          <img
            src={pokemonData.sprites.front_default}
            alt={pokemonData.name}
            width="120"
          />
          <p>
            <strong>Abilities:</strong>{' '}
            {pokemonData.abilities.map((a) => a.ability.name).join(', ')}
          </p>
          <p>
            <strong>Type:</strong>{' '}
            {pokemonData.types.map((t) => t.type.name).join(', ')}
          </p>
          <p>
            <strong>Base Experience:</strong> {pokemonData.base_experience}
          </p>
        </div>
      )}
    </div>
  );
};

export default PokemonSearch;