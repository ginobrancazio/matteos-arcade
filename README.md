# Matteo's Arcade

The website at [www.matteosarcade.com](https://www.matteosarcade.com), by Matteo Brancazio.

It is plain HTML, CSS and JavaScript with nothing to install or build. GitHub Pages publishes whatever is on the `main` branch.

## Add a new game

1. Make a folder for it in `games/`, such as `games/my-new-game/`.
2. Put the game in that folder as `index.html`.
3. Add a picture of the game called `cover.jpg` (4:3, about 960 x 720).
4. Open `games.js`, copy the block for an existing game, and change the words and colours.

The new game gets its own cabinet on the front page.

To give a game a way back to the arcade, add this to its menu:

```html
<a href="/">Back to the arcade</a>
```

## Skyline Patrol

There is only one copy of Skyline Patrol. It is hosted at `www.ginobrancazio.com/skyline-patrol/`, and `games/skyline-patrol/index.html` shows it inside a page on this site. Update the game there and it is updated here too.

Browsers keep saved progress separately for each website, so a pilot made on one site does not appear on the other unless the player signs in or uses a save code.

## What is in here

| File | What it does |
| --- | --- |
| `games.js` | The list of games |
| `games/` | One folder per game |
| `index.html`, `style.css`, `arcade.js` | The front page |
| `CNAME` | Tells GitHub Pages which domain to use |
