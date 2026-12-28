/*
  THE GAME LIST
  =============
  This is the only file you need to change to put a new game in the arcade.

  1. Make a folder for the game:   games/my-new-game/
  2. Put the game in it as:        games/my-new-game/index.html
  3. Add a picture of it (4:3):    games/my-new-game/cover.jpg
  4. Copy a block below, change the words, and save.

  If the game keeps a best score in this site's localStorage, add a line such as
    bestScoreKey: 'myGame.best'
  and the cabinet shows it. (Skyline Patrol can't: it runs on another website.)

  The first game in the list gets the first cabinet.
*/
const GAMES = [
  {
    slug: 'skyline-patrol',              // the folder name inside games/
    title: 'Skyline Patrol',             // goes on the lit-up sign
    about: 'Fly a jet through a neon city and stop GLITCH’s drones, on your own or with friends.',
    controls: ['Keyboard', 'Mouse', 'Touch', 'Gamepad'],
    cabinet: '#12908f',                  // main cabinet colour
    trim: '#ffb48a',                     // stripes and control panel
    added: '2026-12-28',                 // shows a "New" sticker for 30 days
  },
];
