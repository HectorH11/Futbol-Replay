const DISC_HEIGHT = 1.9;
const DISC_RADIUS = 1.55;

const KITS = {
  home: { face: "#f9f9f5", edge: "#a99e99", ring: "#be132d", number: "#b00f28", pole: "#9c8f8c" },
  away: { face: "#2b2f31", edge: "#000000", ring: "#d9404a", number: "#ffffff", pole: "#0c0e0f" }
};

function fillCircle(ctx, x, y, radius, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, 2 * Math.PI);
  ctx.fill();
}

function drawShadow(ctx, x, y) {
  const points = arcPoints(0, DISC_HEIGHT, DISC_RADIUS, 0, 2 * Math.PI);
  const onGrass = points.map(([across, height]) => [x + across + height * 0.75, y - height * 0.6]);
  fillShape(ctx, onGrass, "rgba(14, 38, 16, 0.4)");
}

function drawFigure(ctx, x, y, number, kit, hasBall) {
  const screenX = cameraX(x, y, DISC_HEIGHT);
  const screenY = cameraY(y, DISC_HEIGHT);
  const radius = ZOOM * DISC_RADIUS / cameraDistance(y, DISC_HEIGHT);

  if (hasBall) {
    fillCircle(ctx, screenX, screenY, radius * 1.35, "#ffe14a");
  }

  ctx.strokeStyle = kit.pole;
  ctx.lineWidth = radius * 0.28;
  drawPath(ctx, [[x, y, 0], [x, y, DISC_HEIGHT]]);

  fillCircle(ctx, screenX + radius * 0.13, screenY + radius * 0.05, radius, kit.edge);
  fillCircle(ctx, screenX, screenY, radius, kit.face);

  ctx.strokeStyle = kit.ring;
  ctx.lineWidth = radius * 0.14;
  ctx.beginPath();
  ctx.arc(screenX, screenY, radius * 0.86, 0, 2 * Math.PI);
  ctx.stroke();

  ctx.font = "800 " + radius * 1.12 + "px 'Sofia Sans Condensed', 'Arial Narrow', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = kit.number;
  ctx.fillText(number, screenX, screenY + radius * 0.06);
}

function drawBall(ctx, x, y) {
  const size = ZOOM * 0.72 / cameraDistance(y, 0.55);
  fillCircle(ctx, cameraX(x + 0.6, y - 0.45, 0), cameraY(y - 0.45, 0), size * 0.9, "rgba(14, 38, 16, 0.5)");
  fillCircle(ctx, cameraX(x, y, 0.55), cameraY(y, 0.55), size, "#ffe14a");
  ctx.strokeStyle = "#15181a";
  ctx.lineWidth = 1.2;
  ctx.stroke();
}

function drawEveryone(ctx, players, ball, carrier) {
  for (const player of players) {
    drawShadow(ctx, player[1], player[2]);
  }

  const farToNear = [...players].sort((a, b) => b[2] - a[2]);
  let ballDrawn = false;
  for (const [who, x, y] of farToNear) {
    if (!ballDrawn && y < ball[1]) {
      drawBall(ctx, ball[0], ball[1]);
      ballDrawn = true;
    }
    const { number, team } = MATCH.players[who];
    const hasBall = carrier !== null && carrier[0] === who;
    drawFigure(ctx, x, y, number, KITS[team], hasBall);
  }
  if (!ballDrawn) {
    drawBall(ctx, ball[0], ball[1]);
  }
}
