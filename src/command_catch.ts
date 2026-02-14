import type { State } from "./state.js";



export async function commandCatch(state: State, ...args: string[]) {

  if (args.length === 0) {

    console.log("You must provide a pokemon name.");

    return;

  }



  const pokemonName = args[0];

  

  try {

    const pokemon = await state.pokeapi.getPokemon(pokemonName);

    

    console.log(`Throwing a Pokeball at ${pokemonName}...`);



    const chance = Math.floor(Math.random() * pokemon.base_experience);

    const threshold = 40; 



    if (chance > threshold) {

      console.log(`${pokemonName} escaped!`);

      return;

    }



    console.log(`${pokemonName} was caught!`);

    

    state.pokedex[pokemonName] = pokemon;



  } catch (err) {

    console.error(`Error: Could not find pokemon "${pokemonName}"`);

  }

}
