**English** · [Magyar](README.hu.md)

# Armand's Obstacle Course

A small browser game in HTML5, CSS and JavaScript, written as the assignment of a university Multimedia practical course in 2019. The assignment was to remake Starkid's Obstacle Course: at least three levels, a bonus item, handling of lives or deaths, and scoring.

Live: <https://obstacle.armands.dev>

## Status

Coursework, completed in 2019. It is not developed further. In 2026 a Hungarian interface was
added: the switch in the top right corner changes the language (the browser's language is the
default).

## Gameplay

- You play an orange ball and move it from the left edge of the field to the right edge.
- Red boxes are obstacles, some of them moving. Touching one plays a sound, counts a death and puts you back at the start.
- Blue boxes are bonus items: collecting one plays a jingle and increases the box counter.
- There are three levels, each harder than the one before. The death and box counters and the current level are shown beside the field.
- Each completed level adds points (1337, 1500 and 2000). The final score is the total divided by the death count, where finishing the game also counts as one, so fewer deaths give a higher score.
- At the end you enter a name, and the score board shows the name, the score and the death count of the game.

The assignment also asked for text (including a text input for the score board), animation, sound effects, background music and a score board within one session; all of these are present.

## Controls

| Input | Action |
|---|---|
| W / ↑ | up |
| S / ↓ | down |
| A / ← | left |
| D / → | right |
| Left mouse button | start the level |

## Running locally

There is no build step, no package manager and no test suite. Serve the folder with any static server and open `index.html`, for example:

```bash
python3 -m http.server 8000
# → http://localhost:8000
```

Browsers may block the main menu music until the page receives a user gesture.

## Layout

```
index.html                       main menu
game/view/brief/                 briefing page (goal and controls)
game/view/action/                game page with the canvas
game/view/score/                 name input and score board
game/controller/controller_game.js   game logic: levels, movement, collisions, scoring (canvas 2D)
game/controller/controller_score.js  score board; data passed between pages in localStorage
assets/images/                   graphics (PNG, with GIMP .xcf and SVG sources)
assets/sounds/                   music and sound effects
assets/js/jquery.min.js          jQuery (allowed by the assignment)
assets/js/i18n.js                English and Hungarian texts, language switch
assets/css/style.css             styles
```

## Credits

- Music: Rolemusic, "Shipwreck In The Pacific Ocean", "He Plays Me The Best Rhythms", "Beach Wedding Dance" and "The Pirate And The Dancer", from the album [The Pirate And The Dancer](https://freemusicarchive.org/music/Rolemusic/The_Pirate_And_The_Dancer) (Free Music Archive). Licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The files are unchanged.
- Sound effect: JustInvoke, ["Success Jingle"](https://freesound.org/s/446111/) (Freesound). Licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Unchanged.
- Sound effect: adcbicycle, "17" (Freesound), CC0.
- The game shows the same credits at the bottom of the main menu.
- The player figure and all other graphics are my own work.

## Licence

No licence file. All rights reserved. Third-party music, sounds and jQuery keep their own licences.

## Author

Armand Viktor Bozsik
