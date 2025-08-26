// Definição dos Pokémons
const pokemons = [
    { id: 1, name: 'Bulbasaur', type: 'Grama/Venenoso', abilities: 'Overgrow, Chlorophyll', description: 'Bulbasaur é um Pokémon do tipo Grama/Venenoso...', class: 'Inicial', images: ['https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png'] },
    { id: 4, name: 'Charmander', type: 'Fogo', abilities: 'Blaze, Solar Power', description: 'Charmander é um Pokémon do tipo Fogo...', class: 'Inicial', images: ['https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png'] },
    { id: 7, name: 'Squirtle', type: 'Água', abilities: 'Torrent, Rain Dish', description: 'Squirtle é um Pokémon do tipo Água...', class: 'Inicial', images: ['https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png'] },
    { id: 25, name: 'Pikachu', type: 'Elétrico', abilities: 'Static, Lightning Rod', description: 'Pikachu é o Pokémon mascote...', class: 'Elétrico', images: ['https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png'] },
    // Adicione mais Pokémons aqui
];

let currentPokemonIndex = 0;

function searchPokemon() {
    const query = document.getElementById('search').value.toLowerCase();
    const filteredPokemons = pokemons.filter(pokemon => pokemon.name.toLowerCase().includes(query));
    displayPokemons(filteredPokemons);
}

function displayPokemons(pokemonsToDisplay) {
    const pokedex = document.getElementById('pokedex');
    pokedex.innerHTML = ''; // Limpar Pokédex
    pokemonsToDisplay.forEach((pokemon, index) => {
        const pokemonCard = document.createElement('div');
        pokemonCard.classList.add('pokemon-card');
        pokemonCard.onclick = () => showPokemonDetails(index);
        pokemonCard.innerHTML = `
            <img src="${pokemon.images[0]}" alt="${pokemon.name}">
            <h2>${pokemon.name}</h2>
        `;
        pokedex.appendChild(pokemonCard);
    });
}

function showPokemonDetails(pokemonIndex) {
    currentPokemonIndex = pokemonIndex;
    const pokemon = pokemons[currentPokemonIndex];
    
    document.getElementById('modal-title').textContent = pokemon.name;
    document.getElementById('modal-description').textContent = pokemon.description;
    document.getElementById('modal-type').textContent = `Tipo: ${pokemon.type}`;
    document.getElementById('modal-abilities').textContent = `Habilidades: ${pokemon.abilities}`;
    document.getElementById('modal-class').textContent = pokemon.class;
    document.getElementById('modal-img').src = pokemon.images[0];

    document.getElementById('pokemon-modal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('pokemon-modal').style.display = 'none';
}

function prevPokemon() {
    currentPokemonIndex = (currentPokemonIndex === 0) ? pokemons.length - 1 : currentPokemonIndex - 1;
    showPokemonDetails(currentPokemonIndex);
}

function nextPokemon() {
    currentPokemonIndex = (currentPokemonIndex === pokemons.length - 1) ? 0 : currentPokemonIndex + 1;
    showPokemonDetails(currentPokemonIndex);
}

function startApp() {
    document.getElementById('intro').style.display = 'none'; // Esconder introdução
    document.getElementById('main-content').style.display = 'block'; // Mostrar conteúdo principal
    displayPokemons(pokemons); // Carregar Pokémons após o início
}

// Inicializar a Pokédex
displayPokemons(pokemons);
