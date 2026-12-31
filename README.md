# Futbol Replay

[![Tests](https://github.com/HectorH11/Futbol-Replay/actions/workflows/tests.yml/badge.svg)](https://github.com/HectorH11/Futbol-Replay/actions/workflows/tests.yml)

**Live site:** https://hectorh11.github.io/Futbol-Replay/

A web app I'm building from scratch to replay real soccer matches in the browser. It shows a full Bundesliga match in 3D, like it was filmed from a TV camera.

What it does right now:

- Plays the whole match with smooth movement, play, pause and a time slider
- Shows the score and the match clock, with every goal marked on the slider and announced when it goes in
- Works out which player is on the ball
- Counts how many opponents are within 5 meters of that player
- Draws each team's shape around its outfield players
- Colors the pitch by the team that controls each part of it, white for Köln and red for Bayern
- Gives each team a Pressure Score
- Shows a heatmap of where a player has been when I click on them

When players stand close together, their numbers move apart a little so you can read them. The foot of each marker stays on the player's real position.

I am using JavaScript, HTML, CSS and Python to complete this project.

## Pressure Score

Every time a team loses the ball in open play, I check if it wins the ball back within 5 seconds. The score is the percent of those losses that it won back in time, from kickoff up to the minute on the clock. Over the whole match Köln won back 91 of 198 (46%) and Bayern 95 of 186 (51%).

## How to run it

Open the live site, or download this repo and open `index.html` in your browser. There is nothing to install.

To run the tests, open `tests.html` in your browser. They also run on GitHub every time I push.

## Credits

Match data: 1. FC Köln 1-2 FC Bayern München (27 May 2023), from [An integrated dataset of spatiotemporal and event data in elite soccer](https://doi.org/10.6084/m9.figshare.28196177) by Bassek, Rein, Weber and Memmert, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). I kept 1 of every 10 frames and rounded the positions to 10 cm.

Inspired by [Pitch Replay](https://github.com/Sujar-Henry/pitch-replay) by Sujar Henry.
