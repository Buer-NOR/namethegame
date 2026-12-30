# NameTheGame

A browser based video game guessing quiz where players identify games from blurred screenshots and unlock hints with points.

## How it works

- Players start with 10,000 points and play across 20 rounds.
- Each round features an image that can be unblurred, zoomed or switched for a new image by spending points.
- Players can unlock title letters, a censored review snippet and categories in the feedback table.
- The first guess each round is free, while subsequent guesses cost points and add a new row to the attempts table.

## Project structure

- `index.html` - Semantic markup for the header, media clues, hint controls, guess form and feedback table.
- `variables.css` - Colors, typography, spacing, borders and radius.
- `style.css` - Layout and styling
- `script.js` - Game logic, hint unlocking
- `games.js` - Local dataset for the 20 rounds (titles, image sets with progressive blur levels and censored review snippets).

Data source: Game metadata and autocomplete titles are fetched from the LizardByte GameDB API.
