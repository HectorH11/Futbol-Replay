const HEAT_SIZE = 5;
const HEAT_COLUMNS = 21;
const HEAT_ROWS = 14;

function playerTrack(frames, who) {
  const track = [];
  frames.forEach((frame, number) => {
    const player = frame.players.find(other => other[0] === who);
    if (player !== undefined) {
      track.push({ number: number, period: frame.period, x: player[1], y: player[2] });
    }
  });
  return track;
}

function isOnPitch(spot) {
  return spot[0] >= -HALF_LENGTH && spot[0] < HALF_LENGTH && spot[1] >= -HALF_WIDTH && spot[1] < HALF_WIDTH;
}

function spotsSoFar(track, frameNumber, period) {
  const spots = [];
  for (const place of track) {
    if (place.number > frameNumber) {
      break;
    }
    const spot = place.period === period ? [place.x, place.y] : [-place.x, -place.y];
    if (isOnPitch(spot)) {
      spots.push(spot);
    }
  }
  return spots;
}

function emptyGrid() {
  const grid = [];
  for (let row = 0; row < HEAT_ROWS; row++) {
    grid.push(new Array(HEAT_COLUMNS).fill(0));
  }
  return grid;
}

function heatColor(share) {
  const hue = 52 - 52 * share;
  const strength = 0.1 + 0.8 * share;
  return "hsla(" + hue + ", 95%, 50%, " + strength + ")";
}

function drawHeatmap(ctx, grid) {
  const most = Math.max(...grid.flat());
  for (let row = 0; row < HEAT_ROWS; row++) {
    for (let column = 0; column < HEAT_COLUMNS; column++) {
      const visits = grid[row][column];
      if (visits > 0) {
        const left = -HALF_LENGTH + column * HEAT_SIZE;
        const near = -HALF_WIDTH + row * HEAT_SIZE;
        const right = left + HEAT_SIZE;
        const far = Math.min(near + HEAT_SIZE, HALF_WIDTH);
        fillShape(ctx, [[left, near], [right, near], [right, far], [left, far]], heatColor(visits / most));
      }
    }
  }
}

function drawNameTag(ctx, player) {
  const name = MATCH.players[player[0]].name;
  const x = cameraX(player[1], player[2], DISC_HEIGHT);
  const y = cameraY(player[2], DISC_HEIGHT) - 34;
  ctx.font = "700 18px 'Sofia Sans Condensed', 'Arial Narrow', sans-serif";
  const width = ctx.measureText(name).width + 16;
  ctx.fillStyle = "#15181a";
  ctx.fillRect(x - width / 2, y - 13, width, 26);
  ctx.fillStyle = "white";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(name, x, y + 1);
}

function playerAt(players, screenX, screenY) {
  let found = null;
  let shortest = 26;
  for (const player of players) {
    const x = cameraX(player[1], player[2], DISC_HEIGHT);
    const y = cameraY(player[2], DISC_HEIGHT);
    const distance = metersBetween(x, y, screenX, screenY);
    if (distance < shortest) {
      found = player[0];
      shortest = distance;
    }
  }
  return found;
}

function showHeatmapText(who, period) {
  const title = document.getElementById("heatmap-title");
  const note = document.getElementById("heatmap-note");
  document.getElementById("heatmap-off").hidden = who === null;
  if (who === null) {
    title.textContent = "Heatmap";
    note.textContent = "Click a player to see where they've been";
  } else {
    title.textContent = MATCH.players[who].name;
    note.textContent = period === 1 ? "Heatmap since kickoff" : "Heatmap since kickoff, 1st half turned around";
  }
}
