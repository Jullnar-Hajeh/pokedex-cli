import type { State } from "./state.js";



export function cleanInput(text: string): string[] {

  return text.trim().toLowerCase().split(/\s+/);

}



export function startREPL(state: State) {

  state.rl.prompt();



  state.rl.on("line", async (line) => {

    const words = cleanInput(line);

    const commandName = words[0];

    

    const args = words.slice(1);



    if (commandName === "") {

      state.rl.prompt();

      return;

    }



    if (commandName in state.commands) {

      try {

        await state.commands[commandName].callback(state, ...args);

      } catch (err) {

        console.error(err);

      }

    } else {

      console.log("Unknown command");

    }



    state.rl.prompt();

  });

}
