#!/usr/bin/env node

// const yargs = require("yargs");
// const {argv} = yargs(process.argv);
// ^ if options are to be passed in the cli command itself, eg: mokash-pokedex --pokemon=pikachu
// ^ these two lines will convert --pokemon=pikachu to {"pokemon":"pikachu"} which is later accessed in the function call as 
// ^ printPokeStats(argv.pokemon), i.e., printPokeStats("pikachu");
// ^ this is not needed if interactivity is intended, i.e., pokemon name is to be taken from the user as a regular string

const inquirer = require("inquirer"); // for interactivity

const printPokeStats = async (pokeName) => {
    const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${pokeName}`
    );
    const pokemon = await response.json();

    const pokeHeight = pokemon.height;
    const pokeWeight = pokemon.weight;
    const pokeStats = Object.fromEntries(pokemon.stats.map((s) => [s.stat.name, s.base_stat]));
    const pokeTypes = pokemon.types.map(({type})=>type.name);
    const pokeMoves = pokemon.moves.map(({move})=>move.name).slice(0,5);

    console.log(`--------- ${pokeName} ---------`);
    console.log(
        `
Height: ${pokeHeight} ft
Weight: ${pokeWeight} lbs
Base Stats: ${JSON.stringify(pokeStats,null,2)}
Type(s): ${pokeTypes}
Top 5 Moves: ${pokeMoves} 
        `
    );
    console.log("--------- *** ---------");
};

const prompt = inquirer.createPromptModule();
prompt([
    {
        type: "input",
        name: "pokemon",
        message: "Which pokemon would you like to learn about?"
    }
]).then((answers)=>{
    const pokemon = answers.pokemon
    printPokeStats(pokemon);
});
// ^ interactive

// printPokeStats(argv.pokemon);
// ^ for when pokemon is entered as an option in the command itself