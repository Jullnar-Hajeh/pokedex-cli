import type { State } from "./state.js";

export async function commandMapb(state: State) {
  if (!state.previousLocationAreaURL) {
    console.log("you're on the first page");
    return;
  }

  try {
    const data = await state.pokeapi.getLocationAreas(state.previousLocationAreaURL);
    state.nextLocationAreaURL = data.next;
    state.previousLocationAreaURL = data.previous;

    data.results.forEach((loc) => console.log(loc.name));
  } catch (err) {
    console.error(err);
  }
}
