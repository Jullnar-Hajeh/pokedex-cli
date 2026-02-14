import type { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]) {
  if (args.length === 0) {
    console.log("You must provide a location area name.");
    return;
  }

  const locationName = args[0];
  console.log(`Exploring ${locationName}...`);

  try {
    const data = await state.pokeapi.getLocationArea(locationName);
    
    console.log("Found Pokemon:");
    data.pokemon_encounters.forEach((encounter) => {
      console.log(` - ${encounter.pokemon.name}`);
    });
  } catch (err) {
    console.error(`Error: Could not find location area "${locationName}"`);
  }
}
