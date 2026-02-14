import { Cache } from "./pokecache.js";



export class PokeAPI {

  private cache: Cache;



  constructor() {

    this.cache = new Cache(5000);

  }



  async getLocationAreas(pageURL?: string): Promise<LocationAreaResponse> {

    const url = pageURL || "https://pokeapi.co/api/v2/location-area";



    const cachedData = this.cache.get<LocationAreaResponse>(url);

    if (cachedData) {

      return cachedData;

    }



    const response = await fetch(url);

    

    if (!response.ok) {

      throw new Error(`Status Code: ${response.status}`);

    }



    const data = (await response.json()) as LocationAreaResponse;

    this.cache.add(url, data);

    return data;

  }



  async getLocationArea(locationName: string): Promise<LocationArea> {

    const url = `https://pokeapi.co/api/v2/location-area/${locationName}`;



    const cachedData = this.cache.get<LocationArea>(url);

    if (cachedData) {

      return cachedData;

    }



    const response = await fetch(url);



    if (!response.ok) {

      throw new Error(`Status Code: ${response.status}`);

    }



    const data = (await response.json()) as LocationArea;

    this.cache.add(url, data);

    return data;

  }



  async getPokemon(name: string): Promise<Pokemon> {

    const url = `https://pokeapi.co/api/v2/pokemon/${name}`;



    const cachedData = this.cache.get<Pokemon>(url);

    if (cachedData) {

      return cachedData;

    }



    const response = await fetch(url);



    if (!response.ok) {

      throw new Error(`Status Code: ${response.status}`);

    }



    const data = (await response.json()) as Pokemon;

    this.cache.add(url, data);

    return data;

  }

}





export type LocationAreaResponse = {

  count: number;

  next: string | null;

  previous: string | null;

  results: {

    name: string;

    url: string;

  }[];

};



export type LocationArea = {

  name: string;

  pokemon_encounters: {

    pokemon: {

      name: string;

      url: string;

    };

  }[];

};



export type Pokemon = {

  id: number;

  name: string;

  base_experience: number;

  height: number;

  weight: number;

  stats: {

    base_stat: number;

    stat: {

      name: string;

      url: string;

    };

  }[];

  types: {

    slot: number;

    type: {

      name: string;

      url: string;

    };

  }[];

};
