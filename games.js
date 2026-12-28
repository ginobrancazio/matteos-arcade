/*
  THE GAME LIST
  =============
  This is the only file you need to change to put a new game in the arcade.

  1. Make a folder for the game:   games/my-new-game/
  2. Put the game in it as:        games/my-new-game/index.html
  3. Add a picture of it (4:3):    games/my-new-game/cover.jpg
  4. Copy a block below, change the words, and save.

  The first game in the list gets the first cabinet.
*/
const GAMES = [
  {
    slug: 'skyline-patrol',              // the folder name inside games/
    title: 'Skyline Patrol',             // goes on the lit-up sign
    about: 'Fly a jet between neon towers and knock the hijacked delivery drones out of the sky.',
    controls: ['Keyboard', 'Mouse', 'Touch', 'Gamepad'],
    cabinet: '#12908f',                  // main cabinet colour
    trim: '#ffb48a',                     // stripes and control panel
    added: '2026-12-28',                 // shows a "New" sticker for 30 days
    bestScoreKey: 'skylinePatrol.best'   // where the game saves the best score (leave out if it doesn't)
  },
];
