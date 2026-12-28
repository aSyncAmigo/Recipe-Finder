Recipe Finder

A JavaScript project with a search box and Indian recipes.

Files
- index.html — webpage structure
- style.css — colors and layout
- script.js — recipe array, search, and recipe details

How the program works
1. Recipes are stored as objects inside a JavaScript array.
2. The `showRecipes()` function reads the search box.
3. `filter()` selects recipes whose names, regions, or ingredients contain the typed text.
4. JavaScript creates a card for each matching recipe.
5. Clicking View Recipe calls `showDetails()` to display ingredients and cooking steps.