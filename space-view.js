const SPACE_COLUMNS = 42;
const SPACE_ROWS = 27;

const SPACE_COLORS = {
  home: "rgba(255, 255, 255, 0.5)",
  away: "rgba(248, 70, 104, 0.62)"
};

function makeSpots() {
  const spots = [];
  const cellLength = 2 * HALF_LENGTH / SPACE_COLUMNS;
  const cellWidth = 2 * HALF_WIDTH / SPACE_ROWS;
  for (let column = 0; column < SPACE_COLUMNS; column++) {
    for (let row = 0; row < SPACE_ROWS; row++) {
      spots.push([-HALF_LENGTH + (column + 0.5) * cellLength, -HALF_WIDTH + (row + 0.5) * cellWidth]);
    }
  }
  return spots;
}

const SPOTS = makeSpots();

function addCell(ctx, spot) {
  const [x, y] = spot;
  const halfLength = HALF_LENGTH / SPACE_COLUMNS;
  const halfWidth = HALF_WIDTH / SPACE_ROWS;
  const near = y - halfWidth;
  const far = y + halfWidth;
  ctx.moveTo(cameraX(x - halfLength, near, 0), cameraY(near, 0));
  ctx.lineTo(cameraX(x + halfLength, near, 0), cameraY(near, 0));
  ctx.lineTo(cameraX(x + halfLength, far, 0), cameraY(far, 0));
  ctx.lineTo(cameraX(x - halfLength, far, 0), cameraY(far, 0));
  ctx.closePath();
}

function drawSpace(ctx, players) {
  const controlled = { home: [], away: [] };
  for (const spot of SPOTS) {
    controlled[teamAt(players, spot)].push(spot);
  }
  for (const team of ["home", "away"]) {
    ctx.beginPath();
    for (const spot of controlled[team]) {
      addCell(ctx, spot);
    }
    ctx.fillStyle = SPACE_COLORS[team];
    ctx.fill();
  }
}

function showSpace(players) {
  const home = Math.round(spaceShare(players, SPOTS, "home"));
  document.getElementById("home-space").textContent = home + "%";
  document.getElementById("away-space").textContent = 100 - home + "%";
  document.getElementById("space-bar").style.width = home + "%";
}
