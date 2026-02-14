import type { State } from "./state.js";



export async function commandMap(state: State) {

  const url = state.nextLocationAreaURL;



  if (!url && !state.previousLocationAreaURL) {

    try {

      const data = await state.pokeapi.getLocationAreas(); 

      state.nextLocationAreaURL = data.next;

      state.previousLocationAreaURL = data.previous;

      

      data.results.forEach((loc) => console.log(loc.name));

    } catch (err) {

      console.error(err);

    }

    return;

  }



  if (!url) {

    console.log("on last page");

    return;

  }



  try {

    const data = await state.pokeapi.getLocationAreas(url);

    state.nextLocationAreaURL = data.next;

    state.previousLocationAreaURL = data.previous;



    data.results.forEach((loc) => console.log(loc.name));

  } catch (err) {

    console.error(err);

  }

}
