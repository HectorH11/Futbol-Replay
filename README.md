# Futbol Replay

[![Tests](https://github.com/HectorH11/Futbol-Replay/actions/workflows/tests.yml/badge.svg)](https://github.com/HectorH11/Futbol-Replay/actions/workflows/tests.yml)

**Live site:** https://hectorh11.github.io/Futbol-Replay/

A web app I'm building from scratch to replay real soccer matches in the browser. It shows a full Bundesliga match in 3D, like it was filmed from a TV camera.

What it does right now:

- Plays the whole match with smooth movement, play, pause and a time slider
- Shows the score and the match clock, with every goal marked on the slider
- Works out which player is on the ball
- Counts how many opponents are within 5 meters of that player
- Measures each team's shape: spread, length and width
- Colors the pitch by the team that controls each part of it
- Scores pressing: how often a team wins the ball back within 5 seconds
- Shows a heatmap of where a player has been when I click on them

I am using JavaScript, HTML, CSS and Python to complete this project.

## How to run it

Open the live site, or download this repo and open `index.html` in your browser. There is nothing to install.

To run the tests, open `tests.html` in your browser. They also run on GitHub every time I push.

## Credits

Match data: 1. FC Köln 1-2 FC Bayern München (27 May 2023), from [An integrated dataset of spatiotemporal and event data in elite soccer](https://doi.org/10.6084/m9.figshare.28196177) by Bassek, Rein, Weber and Memmert, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). I kept 1 of every 10 frames and rounded the positions to 10 cm.

Inspired by [Pitch Replay](https://github.com/Sujar-Henry/pitch-replay) by Sujar Henry.
