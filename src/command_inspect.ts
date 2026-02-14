import type { State } from "./state.js";

export async function commandInspect(state: State, ...args: string[]) {
  if (args.length === 0) {
    console.log("You must provide a pokemon name.");
    return;
  }

  const name = args[0];
  const pokemon = state.pokedex[name];

  if (!pokemon) {
    console.log("you have not caught that pokemon");
    return;
  }

  console.log(`Name: ${pokemon.name}`);
  console.log(`Height: ${pokemon.height}`);
  console.log(`Weight: ${pokemon.weight}`);
  
  console.log("Stats:");
  pokemon.stats.forEach((stat) => {
    console.log(`  -${stat.stat.name}: ${stat.base_stat}`);
  });

  console.log("Types:");
  pokemon.types.forEach((type) => {
    console.log(`  - ${type.type.name}`);
  });
}
