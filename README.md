# Custom CLI Pokédex

Command-line tool to fetch and display Pokémon stats using the PokéAPI.
Followed a tutorial to learn about making my own cli tool; added some features.

## Features
- Fetches Pokémon height, weight, base stats, types, and top 5 moves
- Outputs information in a readable format

## Installation
1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd custom-cli-tut
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Install tool globally:
    ```bash
    sudo npm i -g
    ```
    or
    ```bash
    npm i -g
    ```

### Example Usage
```bash
mokash-pokedex
```
```bash
? Which pokemon would you like to learn about? ```blaziken```
```


Sample output:

```
--------- blaziken ---------

Height: 19 ft
Weight: 520 lbs
Base Stats: {
  "hp": 80,
  "attack": 120,
  "defense": 70,
  "special-attack": 110,
  "special-defense": 70,
  "speed": 80
}
Type(s): fire,fighting
Top 5 Moves: mega-punch,fire-punch,thunder-punch,scratch,swords-dance 
        
--------- *** ---------

```
