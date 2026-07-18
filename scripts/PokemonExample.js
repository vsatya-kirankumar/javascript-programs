const fetchPokemon = async () => {
    const initial = await fetch("https://pokeapi.co/api/v2/type/1");
    const initialJson = await initial.json();

    console.log(initialJson.pokemon);

    const detailsData = initialJson.pokemon.map(async (data) => {
        const pokemonData = await fetch(data.pokemon.url);
        return pokemonData.json();
    });

    const response = await Promise.all(detailsData);
    console.log("Response=", response);

    const payload = await response.map(data => ({
        name: data.name,
        image: data.sprites['front_default']
    }));

    // console.log("Payload= ", payload);
};

fetchPokemon();